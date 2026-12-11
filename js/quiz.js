"use strict";

(() => {
    const Tour = window.Tour;
    let index = 0;
    let answers = [];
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

            if (index === questions.length) {
                const score = questions.filter((item, i) => item[2] === answers[i]).length;
                const heading = document.createElement("h3");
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
                reset.textContent = "Ulangi Kuis";
                reset.onclick = () => {
                    index = 0;
                    answers = [];
                    render().focus();
                };
                container.append(reset);
                return heading;
            }

            const [prompt, options, correct, explanation, , visual] = questions[index];
            const heading = document.createElement("h3");
            heading.textContent = (index + 1) + " / " + questions.length + " · " + prompt;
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
                render().focus();
            };

            options.forEach((option, i) => {
                const button = document.createElement("button");
                button.textContent = option;
                button.onclick = () => {
                    answers[index] = i;
                    render();
                    container.querySelector(".quiz-next").focus();
                };
                button.disabled = answers[index] !== undefined;
                if (visual?.choices) {
                    button.replaceChildren(quizImage(option, descriptions[option]), document.createTextNode("Foto " + String.fromCharCode(65 + i)));
                }
                if (answers[index] === i) button.append(" · Pilihanmu");
                choices.append(button);
            });

            container.append(heading);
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

