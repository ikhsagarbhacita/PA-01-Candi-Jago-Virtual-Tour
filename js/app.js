"use strict";

(() => {
    const Tour = window.Tour;
    const $ = id => document.getElementById(id);
    const panel = $("panel");
    const content = $("panel-content");
    const scene = $("scene");
    const localFiles = new Map();
    const photoByTitle = new Map(Tour.gallery.map(photo => [photo.title, photo]));
    const storageKey = "candi-jago-visited-v1";
    let visited = new Set();
    let current;
    let mesh;
    let latest = 0;
    let pending;
    let panelView;
    let panelTopic;
    let selectedPhoto;
    let previousPanel;
    let focusReturn;
    let galleryFocus;
    let frame;
    const flat = $("flat-view");
    let flatMode = false;
    let flatU = .5;
    let flatV = .5;
    let flatSource = "";
    let drag;
    const wrap = value => ((value % 1) + 1) % 1;

    function activateFlatView() {
        flatMode = true;
        scene.hidden = true;
        flat.hidden = false;
        if (flatSource) flat.style.backgroundImage = "url(" + JSON.stringify(flatSource) + ")";
        resetView();
    }

    function paintFlatView() {
        const width = flat.clientWidth;
        const height = flat.clientHeight;
        if (!width || !height) return;
        const imageHeight = Math.max(height * 2.1, width / 2);
        const imageWidth = imageHeight * 2;
        flat.style.backgroundSize = imageWidth + "px " + imageHeight + "px";
        flat.style.backgroundPosition = (width / 2 - flatU * imageWidth) + "px "
            + (height / 2 - flatV * imageHeight) + "px";
        Tour.projectFlatHotspots(flatU, flatV, imageWidth, imageHeight);
    }

    flat.addEventListener("pointerdown", event => {
        if (drag || event.button !== 0) return;
        drag = {id: event.pointerId, x: event.clientX, y: event.clientY};
        flat.setPointerCapture(event.pointerId);
    });
    flat.addEventListener("pointermove", event => {
        if (event.pointerId !== drag?.id) return;
        const height = Math.max(flat.clientHeight * 2.1, flat.clientWidth / 2);
        flatU = wrap(flatU - (event.clientX - drag.x) / (height * 2));
        flatV = Math.max(.24, Math.min(.76, flatV - (event.clientY - drag.y) / height));
        drag.x = event.clientX;
        drag.y = event.clientY;
        paintFlatView();
    });
    flat.addEventListener("lostpointercapture", () => { drag = null; });
    window.addEventListener("resize", () => { if (flatMode) paintFlatView(); });
    scene.addEventListener("render-target-loaded", () => {
        scene.canvas?.addEventListener("webglcontextlost", event => {
            event.preventDefault();
            activateFlatView();
        });
    });


    try {
        const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
        if (Array.isArray(saved)) visited = new Set(saved.filter(id => Tour.byId[id]));
    } catch {
        // Progres tetap tersedia selama sesi ini.
    }

    function element(tag, text, parent = content) {
        const item = document.createElement(tag);
        item.textContent = text;
        parent.append(item);
        return item;
    }

    function button(label, action, parent = content) {
        const item = element("button", label, parent);
        item.addEventListener("click", action);
        return item;
    }

    function updateProgress() {
        $("progress-bar").max = Tour.scenes.length;
        $("progress-bar").value = visited.size;
        $("progress-count").textContent = visited.size + " / " + Tour.scenes.length + " lokasi dikunjungi";
    }

    const ready = new Promise(resolve => {
        if (!window.AFRAME) return resolve(false);
        if (scene.hasLoaded) return resolve(true);
        const timeout = window.setTimeout(() => resolve(false), 12000);
        scene.addEventListener("loaded", () => {
            window.clearTimeout(timeout);
            resolve(true);
        }, {once: true});
    });

    function prepareViewer() {
        if (mesh) return true;
        if (!scene.renderer || !scene.camera) return false;
        const THREE = AFRAME.THREE;
        const geometry = new THREE.SphereGeometry(80, 64, 40);
        geometry.scale(-1, 1, 1);
        mesh = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({color: 0x101c16}));
        scene.setObject3D("panorama", mesh);
        return true;
    }

    function resetView() {
        if (!current) return;
        if (flatMode) {
            flatU = current.u;
            flatV = current.startV ?? .5;
            paintFlatView();
            return;
        }
        const direction = Tour.direction(current.u, current.startV ?? .50);
        const controls = $("camera").components["look-controls"];
        const yaw = Math.atan2(-direction.x, -direction.z);
        const pitch = Math.asin(direction.y);
        controls.yawObject.rotation.y = yaw;
        controls.pitchObject.rotation.x = pitch;
        controls.updateOrientation();
    }

    function trackHotspots() {
        if (!flatMode) Tour.projectHotspots(scene.camera);
        frame = requestAnimationFrame(trackHotspots);
    }

    function loadImage(url) {
        return new Promise((resolve, reject) => {
            const image = new Image();
            const timeout = window.setTimeout(() => finish(new Error("Waktu pemuatan habis.")), 12000);
            function finish(error) {
                window.clearTimeout(timeout);
                image.onload = image.onerror = null;
                if (error) reject(error);
                else resolve(image);
            }
            image.onload = () => finish();
            image.onerror = () => finish(new Error("Browser tidak bisa membaca gambar."));
            image.src = url;
        });
    }

    async function requestPanorama(target, file, retry) {
        if (file) {
            const url = URL.createObjectURL(file);
            try {
                const image = await loadImage(url);
                return {image, url, temporary: true};
            } catch (error) {
                URL.revokeObjectURL(url);
                throw error;
            }
        }

        const preview = target.src.replace("panoramas/", "panoramas/preview/");
        const suffix = retry && location.protocol !== "file:" ? "?retry=" + Date.now() : "";
        let imageError;
        for (const url of [flatMode ? preview : target.src, flatMode ? target.src : preview]) {
            try {
                return {image: await loadImage(url + suffix), url: url + suffix};
            } catch (error) {
                imageError = error;
            }
        }

        if (location.protocol !== "file:") {
            const response = await fetch(target.src, {cache: "no-store", signal: AbortSignal.timeout(6000)});
            if (!response.ok) throw new Error("Server mengembalikan HTTP " + response.status + ".");
            const bytes = await response.blob();
            const url = URL.createObjectURL(new Blob([bytes], {type: "image/jpeg"}));
            try {
                return {image: await loadImage(url), url, temporary: true};
            } catch {
                URL.revokeObjectURL(url);
                throw new Error("Isi yang dikirim server bukan JPEG yang bisa dibaca.");
            }
        }
        throw imageError;
    }

    function applyPanorama(image) {
        const THREE = AFRAME.THREE;
        const limit = Math.min(4096, scene.renderer.capabilities.maxTextureSize);
        let source = image;
        if (Math.max(image.width, image.height) > limit) {
            const scale = limit / Math.max(image.width, image.height);
            source = document.createElement("canvas");
            source.width = Math.round(image.width * scale);
            source.height = Math.round(image.height * scale);
            source.getContext("2d").drawImage(image, 0, 0, source.width, source.height);
        }
        const texture = new THREE.Texture(source);
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.needsUpdate = true;
        try {
            scene.renderer.initTexture(texture);
        } catch (error) {
            texture.dispose();
            throw error;
        }
        const previous = mesh.material.map;
        mesh.material.map = texture;
        mesh.material.color.set(0xffffff);
        mesh.material.needsUpdate = true;
        previous?.dispose();
    }

    async function changeScene(id, retry = false) {
        const target = Tour.byId[id];
        if (!target || (!mesh && !flatMode) || $("tour").hidden) return;
        const ticket = ++latest;
        pending = id;
        Tour.stopAudio();
        $("retry").hidden = true;
        $("hotspots").hidden = true;
        $("load-notice").hidden = false;
        $("load-message").textContent = "Memuat " + target.title + "…";

        let loaded;
        try {
            loaded = await requestPanorama(target, localFiles.get(id), retry);
            if (ticket !== latest) return;
            if (flatSource.startsWith("blob:")) URL.revokeObjectURL(flatSource);
            flatSource = loaded.url;
            if (!flatMode) {
                try {
                    applyPanorama(loaded.image);
                } catch (error) {
                    console.warn("Tampilan WebGL gagal, menggunakan Mode Kompatibel.", error);
                    activateFlatView();
                }
            }
            if (flatMode) flat.style.backgroundImage = "url(" + JSON.stringify(flatSource) + ")";

            current = target;
            $("scene-title").textContent = current.title;
            Tour.setHotspots(current, changeScene, showCurrentInfo);
            $("hotspots").hidden = false;
            $("load-notice").hidden = true;
            resetView();
            visited.add(id);
            try {
                localStorage.setItem(storageKey, JSON.stringify([...visited]));
            } catch {
                // Mode privat dapat memblokir penyimpanan.
            }
            updateProgress();
        } catch (error) {
            if (ticket !== latest) return;
            console.warn("Panorama gagal dimuat", target.src, error);
            $("load-message").textContent = target.title + " gagal dimuat. " + error.message
                + " Coba lagi, atau buka Info dan Lokasi.";
            $("hotspots").hidden = false;
            $("retry").hidden = false;
        } finally {
            if (loaded?.temporary && loaded.url !== flatSource) URL.revokeObjectURL(loaded.url);
        }
    }

    async function startTour() {
        $("start").disabled = true;
        $("landing-status").textContent = "Menyiapkan penampil panorama…";
        try {
            if (location.protocol === "file:" || !await ready || !prepareViewer()) activateFlatView();
        } catch (error) {
            console.warn("A-Frame tidak tersedia, menggunakan Mode Kompatibel.", error);
            activateFlatView();
        }
        $("landing").hidden = true;
        $("tour").hidden = false;
        updateSlideshow();
        requestAnimationFrame(() => {
            if (flatMode) paintFlatView();
            else scene.resize?.();
        });
        trackHotspots();
        changeScene(current?.id || Tour.scenes[0].id);
        $("scene-title").focus();
        $("landing-status").textContent = "";
        $("start").disabled = false;
    }

    let activeSlide = 0;
    let slideTimer;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let swipe;
    const slideTrack = $("featured-slides");

    const slides = Tour.featured.map(({src, title, text}, index) => {
        const figure = element("figure", "", $("featured-slides"));
        figure.className = "hero-photo";
        figure.hidden = index !== 0;
        figure.setAttribute("aria-label", (index + 1) + " dari " + Tour.featured.length);
        const image = element("img", "", figure);
        image.src = src;
        image.alt = title;
        image.draggable = false;
        const caption = element("figcaption", "", figure);
        element("strong", title, caption);
        element("p", text, caption);
        return figure;
    });

    const slideMarks = slides.map(() => element("span", "", $("slide-count")));

    function showSlide(index) {
        slides[activeSlide].hidden = true;
        activeSlide = (index + slides.length) % slides.length;
        slides[activeSlide].hidden = false;
        slideMarks.forEach((mark, index) => {
            mark.className = index === activeSlide ? "active" : "";
        });
    }

    function updateSlideshow() {
        clearInterval(slideTimer);
        if (!motion.matches && !swipe && !$("landing").hidden && !panel.open && !document.hidden
                && !slideTrack.matches(":focus-visible")) {
            slideTimer = setInterval(() => showSlide(activeSlide + 1), 6500);
        }
    }

    function slideStep(step) {
        showSlide(activeSlide + step);
        updateSlideshow();
    }

    slideTrack.addEventListener("pointerdown", event => {
        if (event.button !== 0 || swipe) return;
        swipe = {id: event.pointerId, x: event.clientX, y: event.clientY};
        slideTrack.setPointerCapture(event.pointerId);
        updateSlideshow();
    });
    slideTrack.addEventListener("pointerup", event => {
        if (swipe?.id !== event.pointerId) return;
        const dx = event.clientX - swipe.x;
        const dy = event.clientY - swipe.y;
        swipe = null;
        if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) slideStep(dx < 0 ? 1 : -1);
        else updateSlideshow();
    });
    slideTrack.addEventListener("lostpointercapture", () => {
        swipe = null;
        updateSlideshow();
    });
    slideTrack.addEventListener("pointercancel", () => {
        swipe = null;
        updateSlideshow();
    });
    slideTrack.addEventListener("keydown", event => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        slideStep(event.key === "ArrowLeft" ? -1 : 1);
    });
    slideTrack.addEventListener("focus", updateSlideshow);
    slideTrack.addEventListener("blur", () => setTimeout(updateSlideshow, 0));
    document.addEventListener("visibilitychange", updateSlideshow);
    motion.addEventListener("change", updateSlideshow);
    showSlide(0);
    updateSlideshow();

    function guidePanel() {
        if (location.protocol === "file:") {
            element("p", "Dari file ini, tur akan memakai Mode Kompatibel. Jalankan tur melalui Live Server di VS Code atau perintah node server.cjs untuk membuka tampilan 3D.");
        }
        element("h3", "Memulai Tur");
        element("p", "Pilih Mulai Jelajahi untuk membuka Jalan Raya. Geser foto beranda ke kiri atau kanan untuk berpindah slide. Di dalam tur, geser panorama untuk mencari objek dan panah.");
        const table = element("table", "");
        table.className = "guide-table";
        const headers = table.createTHead().insertRow();
        for (const label of ["Kontrol", "Cara Pakai"]) element("th", label, headers).scope = "col";
        const body = table.createTBody();
        const rows = [
            ["Panah di Panorama", "Pilih panah untuk berpindah ke titik yang terhubung. Label Pintasan berarti lompat antarfoto."],
            ["Tombol i dan Info", "Buka materi lokasi, foto detail, dan narasi Bahasa Indonesia."],
            ["Daftar Lokasi", "Pilih titik mana pun atau lihat jalur yang terhubung dari lokasi aktif."],
            ["Galeri", "Pilih foto untuk melihatnya dalam ukuran besar."],
            ["Kuis", "Jawab soal teks dan gambar. Pembahasan muncul setelah memilih jawaban."],
            ["Reset Pandangan", "Kembalikan kamera ke arah awal lokasi."],
            ["Musik", "Musik mulai otomatis jika peramban mengizinkan, atau saat interaksi pertama. Musik dijeda saat narasi dibacakan."]
        ];
        for (const [control, instruction] of rows) {
            const row = body.insertRow();
            element("th", control, row).scope = "row";
            element("td", instruction, row);
        }
        element("h3", "Kontrol Keyboard");
        element("p", "Gunakan Tab dan Enter untuk tombol, tombol I untuk Info, panah kiri dan kanan untuk berpindah sesuai daftar, serta Escape untuk menutup panel.");
        element("h3", "Jika Panorama Gagal Dimuat");
        element("p", "Pilih Coba Lagi. Pastikan folder assets ikut diekstrak dan server dibuka dari folder yang berisi index.html. Untuk menjalankan server proyek, gunakan node server.cjs lalu buka http://127.0.0.1:8000.");
    }

    function aboutPanel() {
        element("h3", "Tentang Proyek");
        element("p", "Candi Jago VR Tour adalah tur edukasi situs Candi Jago di Tumpang, Kabupaten Malang. Jelajahi 24 lokasi 360° dan amati detail relief, arsitektur, serta dokumentasi pemugaran.");
        element("h3", "Pengembang");
        element("p", "I Gede Ikhsa Garbhacita NP (23550207111072) · Teknik Informatika, Fakultas Ilmu Komputer, Universitas Brawijaya.");
        element("h3", "Dokumentasi dan Referensi");
        element("p", "Foto berasal dari dokumentasi pribadi. Panorama diambil dengan HP dan 360 Photo Cam. Materi merujuk papan informasi di lokasi dan publikasi Kementerian Pendidikan dan Kebudayaan.");
        sourceLink("Relief Cerita Bersifat Hindu di Candi Jago", Tour.sources.relief);
        sourceLink("Album Peninggalan Sejarah dan Purbakala", Tour.sources.history);
        button("Pilih Foto Panorama Lokal", () => $("local-photos").click());
    }

    function sourceLink(label, url) {
        const link = element("a", label);
        link.href = url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
    }

    function infoLocation() {
        return current || Tour.byId[pending] || Tour.scenes[0];
    }

    function openPanel(view, item) {
        if (!panel.open) focusReturn = document.activeElement;
        if (view === "photo") {
            previousPanel = panelView;
            galleryFocus = document.activeElement;
            selectedPhoto = item;
        }
        panelView = view;
        renderPanel();
        if (!panel.open) panel.showModal();
        updateSlideshow();
        panel.scrollTop = 0;
    }

    function photoGrid(photos) {
        const grid = element("div", "");
        grid.className = "photo-grid";
        for (const photo of photos) {
            const tile = button("", () => openPanel("photo", photo), grid);
            const img = element("img", "", tile);
            img.src = photo.src;
            img.alt = "";
            img.loading = "lazy";
            tile.dataset.photo = photo.title;
            element("span", photo.title, tile);
        }
    }

    function showCurrentInfo(topic) {
        panelTopic = topic || infoLocation().topic;
        openPanel("info");
    }

    function renderPanel() {
        Tour.stopAudio();
        content.replaceChildren();
        const titles = {
            guide: "Panduan", about: "Tentang Tur", locations: "Daftar Lokasi",
            gallery: "Galeri Dokumentasi", quiz: "Kuis Candi Jago",
            info: Tour.topics[panelTopic || infoLocation().topic].title
        };
        $("panel-title").textContent = panelView === "photo" ? selectedPhoto.title : titles[panelView];

        switch (panelView) {
            case "guide":
                guidePanel();
                break;
            case "about":
                aboutPanel();
                break;
            case "locations": {
                if (current) {
                    element("h3", "Terhubung dari " + current.title);
                    const routes = element("div", "");
                    routes.className = "actions";
                    for (const route of current.routes) {
                        button(Tour.byId[route.to].title + (route.virtual ? " · Pintasan" : ""), () => {
                            panel.close();
                            changeScene(route.to);
                        }, routes);
                    }
                }
                element("h3", "Semua Lokasi");
                const list = element("div", "");
                list.className = "location-list";
                for (const location of Tour.scenes) {
                    const tile = button(location.title + (visited.has(location.id) ? " · ✓" : ""), () => {
                        panel.close();
                        changeScene(location.id);
                    }, list);
                    if (location === current) tile.setAttribute("aria-current", "location");
                }
                button("Pilih Foto Panorama Lokal", () => $("local-photos").click());
                break;
            }
            case "info": {
                const location = infoLocation();
                const key = panelTopic || location.topic;
                const topic = Tour.topics[key];
                element("p", location.title).className = "place";
                element("p", topic.text);
                content.append(Tour.audioControls(topic, key));
                if (topic.detail?.length) {
                    const details = element("section", "");
                    details.className = "material-details";
                    element("h3", "Lebih Dekat", details);
                    for (const paragraph of topic.detail) element("p", paragraph, details);
                }
                if (["sejarah", "relief", "arca", "arsitektur", "pelestarian"].includes(key)) {
                    element("p", "Sumber utama materi adalah papan informasi dan dokumentasi di situs.").className = "source";
                    if (key === "relief") sourceLink("Bacaan Pendamping Relief Candi Jago", Tour.sources.relief);
                    if (key === "sejarah") sourceLink("Bacaan Pendamping Sejarah Candi Jago", Tour.sources.history);
                }
                const references = {pemugaran: "Laporan Pemugaran · November 2026", tahapDua: "Laporan Tahap Kedua · September 2026"};
                for (const ref of topic.references || []) sourceLink(references[ref], Tour.sources[ref]);
                photoGrid(topic.photos.map(title => photoByTitle.get(title)));
                break;
            }
            case "gallery":
                photoGrid(Tour.gallery);
                break;
            case "photo": {
                const back = button("Kembali ke Galeri Foto", () => {
                    openPanel(previousPanel);
                    [...content.querySelectorAll("[data-photo]")]
                        .find(item => item.dataset.photo === galleryFocus?.dataset.photo)?.focus();
                });
                const image = element("img", "");
                image.className = "photo-full";
                image.alt = selectedPhoto.title;
                image.src = selectedPhoto.src;
                back.focus();
                break;
            }
            case "quiz":
                Tour.quizPanel(content);
                break;
        }
    }

    $("start").addEventListener("click", startTour);
    $("reset").addEventListener("click", resetView);
    $("retry").addEventListener("click", () => changeScene(pending, true));
    $("home").addEventListener("click", () => {
        latest++;
        cancelAnimationFrame(frame);
        Tour.stopAudio();
        $("tour").hidden = true;
        $("landing").hidden = false;
        updateSlideshow();
        if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
        $("start").focus();
    });

    const full = $("fullscreen");
    full.hidden = !document.fullscreenEnabled;
    full.addEventListener("click", async () => {
        try {
            if (document.fullscreenElement) await document.exitFullscreen();
            else await document.documentElement.requestFullscreen();
        } catch {
            full.textContent = "Layar Penuh Tidak Tersedia";
        }
    });
    document.addEventListener("fullscreenchange", () => {
        full.textContent = document.fullscreenElement ? "Keluar Layar Penuh" : "Layar Penuh";
    });

    document.querySelectorAll("[data-panel]").forEach(item => {
        item.addEventListener("click", () => {
            if (item.dataset.panel === "info") showCurrentInfo();
            else openPanel(item.dataset.panel);
        });
    });
    panel.addEventListener("close", () => {
        Tour.stopAudio();
        updateSlideshow();
        if (focusReturn?.isConnected) focusReturn.focus();
    });

    $("local-photos").addEventListener("change", async event => {
        const files = Array.from(event.target.files);
        event.target.value = "";
        const names = new Map(Tour.scenes.flatMap(item => [item.src, item.original].map(src => [
            decodeURIComponent(src.split("/").pop()).toLowerCase(), item.id
        ])));
        const count = await Promise.all(files.map(async file => {
            const id = names.get(file.name.toLowerCase()) || (files.length === 1 && (current?.id || Tour.scenes[0].id));
            if (!id) return false;
            const url = URL.createObjectURL(file);
            try {
                const image = await loadImage(url);
                if (Math.abs(image.width / image.height - 2) > .02) return false;
                localFiles.set(id, file);
                return true;
            } catch {
                return false;
            } finally {
                URL.revokeObjectURL(url);
            }
        }));
        const accepted = count.filter(Boolean).length;
        if (panel.open) {
            content.querySelector(".file-status")?.remove();
            const result = element("p", accepted + " / " + files.length + " foto panorama lokal diterima.");
            result.className = "file-status";
            result.setAttribute("role", "status");
        }
        if (accepted && pending && !$("tour").hidden) changeScene(pending);
    });

    document.addEventListener("keydown", event => {
        if ($("tour").hidden || panel.open || event.altKey || event.ctrlKey || event.metaKey) return;
        if (event.key.toLowerCase() === "i") showCurrentInfo();

        const step = {ArrowLeft: -1, ArrowRight: 1}[event.key];
        if (step) {
            event.preventDefault();
            const index = Tour.scenes.indexOf(Tour.byId[pending] || current || Tour.scenes[0]);
            const destination = Tour.scenes[index + step];
            if (destination) changeScene(destination.id);
        }
    });

    updateProgress();
})();




