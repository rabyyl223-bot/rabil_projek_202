
// ==================================
// 1. MULAI WEBSITE
// ==================================

function startWebsite() {
    const main = document.getElementById("main-content");

    main.classList.remove("hidden");

    // Coba putar musik setelah interaksi pengguna
    music.play().then(() => {
        musicButton.textContent = "🎵 Pause Musik";
    }).catch(() => {
        musicButton.textContent = "🎵 Putar Musik";
    });

    setTimeout(() => {
        document.getElementById("letter").scrollIntoView({
            behavior: "smooth"
        });
    }, 300);
}


// ==================================
// 2. MUSIK ROMANTIS
// ==================================

const music = document.getElementById("music");
const musicButton = document.getElementById("musicButton");

musicButton.addEventListener("click", function() {

    if (music.paused) {

        music.play().then(() => {
            musicButton.textContent = "🎵 Pause Musik";
        }).catch(() => {
            musicButton.textContent = "🎵 Musik Gagal Diputar";
        });

    } else {

        music.pause();
        musicButton.textContent = "🎵 Putar Musik";

    }

});


// ==================================
// 3. MEMBUKA SURAT CINTA
// ==================================

let letterOpened = false;

function openLetter() {

    if (letterOpened) return;

    letterOpened = true;

    const envelope = document.getElementById("envelope");
    const content = document.getElementById("letterContent");
    const hint = document.getElementById("letterHint");

    envelope.classList.add("open");

    hint.textContent = "Surat kecil khusus untukmu 💗";

    setTimeout(() => {

        content.classList.remove("hidden");

        content.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }, 900);

    createFloatingItems(12);
}


// ==================================
// 4. MEMBUKA KOTAK HADIAH
// ==================================

let giftOpened = false;

function openGift() {

    if (giftOpened) return;

    giftOpened = true;

    const giftBox = document.getElementById("giftBox");
    const message = document.getElementById("giftMessage");
    const hint = document.getElementById("giftHint");

    giftBox.classList.add("open");
    hint.textContent = "Ada sesuatu yang khusus untukmu. ❤️";

    createFloatingItems(12);

    setTimeout(() => {
        message.classList.remove("hidden");

        message.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        // Kelopak dan bunga kecil muncul saat buket diperlihatkan.
        createFloatingItems(18);
    }, 950);

}


// ==================================
// 5. PERTANYAAN ROMANTIS
// ==================================


// PERTANYAAN PERTAMA
function answerQuestion(answer) {
    const card = document.getElementById("questionCard");
    const intro = document.getElementById("questionIntro");
    const loveQuestion = document.getElementById("loveQuestion");

    card.classList.add("hidden");
    intro.classList.remove("hidden");

    createFloatingItems(15);

    // Tulisan pertama
    setTimeout(() => {
        document.getElementById("introText").textContent =
            "Yuni, there's something special...";
    }, 2000);

    // Tampilkan pertanyaan terakhir
    setTimeout(() => {
        intro.classList.add("hidden");
        loveQuestion.classList.remove("hidden");

        loveQuestion.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }, 6000);
}

// PERTANYAAN MENJADI PACAR
function loveAnswer(answer) {

    const loveQuestion = document.getElementById("loveQuestion");
    const result = document.getElementById("answerResult");

    const resultTitle = document.getElementById("resultTitle");
    const answerText = document.getElementById("answerText");

    loveQuestion.classList.add("hidden");
    result.classList.remove("hidden");

    if (answer === "yes") {

        resultTitle.textContent = "YEAY! I LOVE YOU! ❤️";

        answerText.textContent =
            "Terima kasih sudah menerima aku, Yuni. " +
            "Aku berharap kita bisa saling menjaga, " +
            "saling memahami, dan membuat banyak kenangan indah bersama. " +
            "Ini adalah awal cerita baru kita. I love you! 💗";

        createFloatingItems(50);

    } else {

        resultTitle.textContent = "Terima Kasih Sudah Jujur 💗";

        answerText.textContent =
            "Tidak apa-apa, Yuni. Aku menghargai jawabanmu. " +
            "Terima kasih sudah membaca hadiah kecil yang aku buat. " +
            "Semoga kamu selalu bahagia dan mendapatkan hal-hal baik.";

        createFloatingItems(20);

    }

    result.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

}



// ==================================
// 6. ANIMASI HATI DAN BUNGA
// ==================================

function createFloatingItems(amount = 1) {

    const container =
        document.getElementById("floating-container");

    const symbols = ["💗", "💕", "❤️", "🌻", "🌸", "🌷"];

    for (let i = 0; i < amount; i++) {

        const item = document.createElement("div");

        item.className = "floating-item";

        item.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        item.style.left = Math.random() * 100 + "%";

        item.style.fontSize =
            (15 + Math.random() * 20) + "px";

        item.style.animationDuration =
            (4 + Math.random() * 5) + "s";

        container.appendChild(item);

        setTimeout(() => {
            item.remove();
        }, 9500);

    }

}


// ==================================
// 7. ANIMASI OTOMATIS
// ==================================

setInterval(() => {

    createFloatingItems(2);

}, 1200);


// ==================================
// 8. KEMBALI KE ATAS
// ==================================

function backToTop() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}
function runAway() {
    const button = document.getElementById("noButton");
    if (!button) return;

    const maxX = window.innerWidth < 600 ? 75 : 145;
    const maxY = 65;

    const randomX = Math.floor(Math.random() * (maxX * 2)) - maxX;
    const randomY = Math.floor(Math.random() * (maxY * 2)) - maxY;

    button.style.position = "relative";
    button.style.left = randomX + "px";
    button.style.top = randomY + "px";
}