"use strict";

(() => {
    const Tour = window.Tour;
    let index = 0;
    let answers = [];
    let started = false;
    let soundEnabled = true;
    let context;
    const melodies = {
        start: [440, 587, 740],
        correct: [523, 659, 784],
        wrong: [440, 330],
        finish: [392, 523, 659, 784]
    };

    async function cue(kind) {
        if (!soundEnabled) return;
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (!AudioContext) return;
        try {
            context ??= new AudioContext();
            if (context.state !== "running") await context.resume();
            if (!soundEnabled || document.hidden || !document.getElementById("panel").open) return;
            melodies[kind].forEach((frequency, i) => {
                const begin = context.currentTime + .015 + i * .085;
                const tone = context.createOscillator();
                const gain = context.createGain();
                tone.type = "triangle";
                tone.frequency.value = frequency;
                gain.gain.setValueAtTime(.001, begin);
                gain.gain.linearRampToValueAtTime(.22, begin + .012);
                gain.gain.exponentialRampToValueAtTime(.001, begin + .14);
                tone.connect(gain);
                gain.connect(context.destination);
                tone.onended = () => { tone.disconnect(); gain.disconnect(); };
                tone.start(begin);
                tone.stop(begin + .15);
            });
        } catch {
            // Kuis tetap dapat digunakan jika perangkat memblokir audio.
        }
    }
    const photos = new Map(Tour.gallery.map(photo => [photo.title, photo.src]));
    const descriptions = {
        "Artefak sisi kiri": "Ukiran wajah pada blok batu di halaman.",
        "Artefak sisi kanan": "Figur batu berdiri di halaman.",
        "Pintu masuk bagian atas": "Anak tangga batu di bawah bukaan persegi.",
        "Pos jaga": "Bangunan berkaca dengan tiang di teras.",
        "Pandangan dari dalam": "Bukaan di antara dua sisi dinding batu.",
        "Papan sejarah Candi Jago": "Papan kuning berisi paragraf dan foto candi."
    };

    function quizImage(title, alt) {
        const image = document.createElement("img");
        image.src = photos.get(title);
        image.alt = alt;
        image.className = "quiz-image";
        return image;
    }

    Tour.quizPanel = function quizPanel(container) {
        const questions = Tour.questions;

        function render() {
            container.replaceChildren();
            const toolbar = document.createElement("div");
            toolbar.className = "quiz-toolbar";
            const progress = document.createElement("progress");
            progress.max = questions.length;
            progress.value = answers.length;
            progress.setAttribute("aria-label", "Jumlah soal yang dijawab");
            const sound = document.createElement("button");
            sound.type = "button";
            sound.className = "quiz-sound";
            function updateSound() {
                sound.setAttribute("aria-pressed", String(soundEnabled));
                sound.textContent = soundEnabled ? "♫ Suara Aktif" : "♪ Suara Nonaktif";
            }
            sound.onclick = () => {
                soundEnabled = !soundEnabled;
                updateSound();
                if (soundEnabled) cue("start");
            };
            updateSound();
            toolbar.append(progress, sound);
            container.append(toolbar);

            if (!started) {
                const heading = document.createElement("h3");
                heading.tabIndex = -1;
                heading.textContent = "Seberapa jauh kamu mengenal Candi Jago?";
                const intro = document.createElement("p");
                intro.textContent = questions.length + " soal teks dan gambar tentang sejarah, relief, arsitektur, dan pemugaran. Pembahasan langsung muncul setelah kamu memilih jawaban.";
                const start = document.createElement("button");
                start.type = "button";
                start.className = "primary quiz-next";
                start.textContent = "Mulai Kuis →";
                start.onclick = () => {
                    started = true;
                    cue("start");
                    render().focus();
                };
                container.append(heading, intro, start);
                return heading;
            }

            if (index === questions.length) {
                const score = questions.filter((item, i) => item[2] === answers[i]).length;
                const heading = document.createElement("h3");
                heading.className = "quiz-score";
                heading.textContent = "Skor " + score + " / " + questions.length;
                heading.tabIndex = -1;
                container.append(heading);
                questions.forEach(([question, options, correct, explanation], i) => {
                    const review = document.createElement("p");
                    review.className = "quiz-feedback";
                    review.textContent = question + " Jawabanmu: " + options[answers[i]]
                        + ". Jawaban tepat: " + options[correct] + ". " + explanation;
                    container.append(review);
                });
                const reset = document.createElement("button");
                reset.className = "primary quiz-next";
                reset.textContent = "Ulangi Kuis";
                reset.onclick = () => {
                    index = 0;
                    answers = [];
                    cue("start");
                    render().focus();
                };
                container.append(reset);
                return heading;
            }

            const [prompt, options, correct, explanation, , visual] = questions[index];
            const heading = document.createElement("h3");
            const step = document.createElement("p");
            step.className = "quiz-step";
            step.textContent = "Pertanyaan " + (index + 1) + " dari " + questions.length;
            heading.textContent = prompt;
            heading.tabIndex = -1;
            const choices = document.createElement("div");
            choices.className = visual?.choices ? "quiz-options quiz-photo-options" : "quiz-options";
            const feedback = document.createElement("p");
            feedback.className = "quiz-feedback";
            feedback.setAttribute("role", "status");
            const next = document.createElement("button");
            next.textContent = index === questions.length - 1 ? "Lihat Skor" : "Soal Berikutnya";
            next.onclick = () => {
                index++;
                if (index === questions.length) cue("finish");
                render().focus();
            };

            options.forEach((option, i) => {
                const button = document.createElement("button");
                button.type = "button";
                const letter = document.createElement("span");
                letter.className = "quiz-letter";
                letter.textContent = String.fromCharCode(65 + i);
                letter.setAttribute("aria-hidden", "true");
                button.append(letter, document.createTextNode(option));
                button.onclick = () => {
                    answers[index] = i;
                    cue(i === correct ? "correct" : "wrong");
                    render();
                    container.querySelector(".quiz-next").focus();
                };
                button.disabled = answers[index] !== undefined;
                if (visual?.choices) {
                    button.replaceChildren(quizImage(option, descriptions[option]), document.createTextNode("Foto " + String.fromCharCode(65 + i)));
                }
                if (answers[index] !== undefined && i === correct) {
                    button.classList.add("quiz-correct");
                    button.append(" · Benar");
                }
                if (answers[index] === i) {
                    if (i !== correct) button.classList.add("quiz-incorrect");
                    button.append(" · Pilihanmu");
                }
                choices.append(button);
            });

            container.append(step, heading);
            if (visual?.photo) container.append(quizImage(visual.photo, visual.alt));
            container.append(choices);
            if (answers[index] !== undefined) {
                feedback.textContent = (answers[index] === correct ? "Benar. " : "Jawaban tepat: " + options[correct] + ". ") + explanation;
                next.className = "quiz-next";
                container.append(feedback, next);
            }
            return heading;
        }

        render();
    };
})();

