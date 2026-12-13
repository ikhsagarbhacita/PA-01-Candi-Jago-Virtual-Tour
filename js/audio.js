"use strict";

(() => {
    const Tour = window.Tour;
    const synth = window.speechSynthesis;
    const tracks = [
        "assets/audios/musik-ambien.wav",
        "assets/audios/musik-selasar.wav",
        "assets/audios/musik-senja.wav"
    ];
    let trackIndex = 0;
    const music = new Audio(tracks[trackIndex]);
    const musicToggles = [...document.querySelectorAll("[data-music]")];
    const narrationFiles = {
        // Tambahkan rekaman lokal jika tersedia, misalnya sejarah: "assets/audios/sejarah.mp3".
    };

    music.preload = "metadata";
    music.volume = .65;
    let musicEnabled = true;
    let awaitingGesture = true;
    let musicRequest = 0;
    let current;
    const controlSets = new Set();

    function showMusic(label, pressed) {
        for (const toggle of musicToggles) {
            toggle.setAttribute("aria-pressed", String(pressed));
            toggle.title = label;
        }
    }

    async function syncMusic() {
        const request = ++musicRequest;
        if (!musicEnabled || document.hidden || current?.state === "playing") {
            music.pause();
            if (musicEnabled && current?.state === "playing") showMusic("Musik dijeda selama narasi", true);
            return;
        }
        try {
            if (music.error) music.load();
            await music.play();
            if (request !== musicRequest) return;
            awaitingGesture = false;
            showMusic("Musik Aktif", true);
        } catch (error) {
            if (request !== musicRequest || error.name === "AbortError") return;
            awaitingGesture = error.name === "NotAllowedError";
            if (awaitingGesture) {
                showMusic("Nyalakan Musik", false);
            } else {
                musicEnabled = false;
                showMusic("Coba Musik Lagi", false);
            }
        }
    }

    music.addEventListener("ended", () => {
        trackIndex = (trackIndex + 1) % tracks.length;
        music.src = tracks[trackIndex];
        syncMusic();
    });
    musicToggles.forEach(toggle => toggle.addEventListener("click", () => {
        musicEnabled = awaitingGesture || !musicEnabled;
        if (!musicEnabled) showMusic("Nyalakan Musik", false);
        syncMusic();
    }));
    function startOnInteraction(event) {
        if (event.target?.closest?.("[data-music]")) return;
        if (musicEnabled && awaitingGesture) syncMusic();
    }
    document.addEventListener("click", startOnInteraction, {capture: true});
    document.addEventListener("keydown", startOnInteraction, {capture: true});
    document.addEventListener("visibilitychange", syncMusic);
    syncMusic();

    function update(state, message) {
        document.documentElement.dataset.narration = state;
        for (const controls of controlSets) {
            if (!controls.wrapper.isConnected && controls !== activeControls) {
                controlSets.delete(controls);
                continue;
            }
            const relevant = controls.key === current?.key;
            setControls(controls, relevant ? state : "idle", relevant || controls === activeControls ? message : "");
        }
    }

    let activeControls;

    function setControls(controls, state, message) {
        controls.play.disabled = state === "playing";
        const playLabel = state === "paused" ? "Lanjutkan Narasi" : "Putar Narasi";
        controls.play.title = playLabel;
        controls.play.setAttribute("aria-label", playLabel);
        controls.pause.disabled = state !== "playing";
        controls.stop.disabled = state === "idle";
        controls.status.textContent = message;
    }

    function finish(session, message) {
        if (session !== current) return;
        clearTimeout(session.timer);
        current = null;
        update("idle", message);
        syncMusic();
    }

    Tour.stopAudio = function stopAudio() {
        const session = current;
        if (!session) return;
        finish(session, "");
        if (session.recording) {
            session.recording.pause();
        } else if (session.utterance) {
            synth.cancel();
            if (synth.paused) synth.resume();
        }
    };

    function speak(session, topic) {
        if (!synth || !window.SpeechSynthesisUtterance) {
            finish(session, "Perangkat ini belum menyediakan pembaca suara. Teks narasi tersedia di atas.");
            return;
        }
        const voices = synth.getVoices();
        const voice = voices.find(item => /^id(?:[-_]|$)/i.test(item.lang));
        if (!voice) {
            finish(session, "Suara Bahasa Indonesia belum terdeteksi. Tambahkan suara Indonesia di pengaturan perangkat atau coba peramban lain. Teks narasi tersedia di atas.");
            return;
        }
        const utterance = new SpeechSynthesisUtterance(topic.narration || topic.text);
        utterance.lang = "id-ID";
        utterance.voice = voice;
        utterance.rate = .90;
        session.utterance = utterance;
        session.timer = setTimeout(() => {
            finish(session, "Pembaca suara tidak merespons. Coba lagi atau baca teks narasi.");
            synth.cancel();
        }, 9000);
        utterance.onstart = () => {
            clearTimeout(session.timer);
            if (session === current) update("playing", "Narasi Sedang Diputar.");
        };
        utterance.onend = () => finish(session, "Narasi Selesai.");
        utterance.onerror = () => finish(session, "Narasi gagal diputar. Coba lagi atau baca teks narasi.");
        if (synth.paused) synth.resume();
        synth.speak(utterance);
    }

    function start(topic, key) {
        if (current?.key === key && current.state === "playing") return;
        if (current?.key === key && current.state === "paused") {
            const session = current;
            session.state = "playing";
            if (session.recording) {
                session.recording.play().catch(() => finish(session, "Rekaman narasi gagal dilanjutkan."));
            } else {
                synth.resume();
            }
            update("playing", "Narasi Sedang Diputar.");
            syncMusic();
            return;
        }

        Tour.stopAudio();
        const session = {state: "playing", key};
        current = session;
        update("playing", "Menyiapkan Narasi…");
        syncMusic();

        const file = narrationFiles[key];
        if (!file) {
            speak(session, topic);
            return;
        }

        const recording = new Audio(file);
        session.recording = recording;
        recording.onended = () => finish(session, "Narasi Selesai.");
        recording.onplaying = () => {
            clearTimeout(session.timer);
            if (session === current) update("playing", "Narasi Sedang Diputar.");
        };
        function useSpeech() {
            if (current !== session || session.recording !== recording) return;
            clearTimeout(session.timer);
            session.recording = null;
            recording.pause();
            if (session.state === "paused") {
                finish(session, "Rekaman narasi tidak tersedia.");
            } else {
                speak(session, topic);
            }
        }
        session.timer = setTimeout(useSpeech, 9000);
        recording.onerror = useSpeech;
        recording.play().catch(useSpeech);
    }

    synth?.getVoices();

    Tour.audioControls = function audioControls(topic, key) {
        const wrapper = document.createElement("section");
        wrapper.className = "narration-panel";
        const row = document.createElement("div");
        row.className = "actions";
        const status = document.createElement("p");
        status.className = "audio-status";
        status.setAttribute("role", "status");

        function button(label, icon, action) {
            const el = document.createElement("button");
            el.type = "button";
            el.title = label;
            el.setAttribute("aria-label", label);
            el.innerHTML = '<svg class="control-icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#icon-' + icon + '"/></svg>';
            el.onclick = action;
            row.append(el);
            return el;
        }

        const play = button("Putar Narasi", "play", () => {
            activeControls = controls;
            start(topic, key);
        });
        const pause = button("Jeda", "pause", () => {
            if (!current) return;
            current.state = "paused";
            if (current.recording) current.recording.pause();
            else synth.pause();
            update("paused", "Narasi Dijeda.");
            syncMusic();
        });
        const stop = button("Berhenti", "stop", Tour.stopAudio);
        const controls = {play, pause, stop, status, wrapper, key};
        controlSets.add(controls);
        wrapper.append(row, status);
        setControls(controls, "idle", narrationFiles[key] ? "Rekaman Bahasa Indonesia." : "Narasi menggunakan suara Bahasa Indonesia dari perangkat.");
        return wrapper;
    };
})();
