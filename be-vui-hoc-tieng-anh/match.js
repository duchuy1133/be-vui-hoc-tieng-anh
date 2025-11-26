// Nhạc nền
const bgMusic = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicToggle");

// Auto play sau 1s (để không bị chặn autoplay)
setTimeout(() => {
    bgMusic.volume = 0.4;
    bgMusic.play();
}, 1000);

// Bật / tắt nhạc
musicBtn.onclick = () => {
    if (bgMusic.paused) {
        bgMusic.play();
        musicBtn.textContent = "🔊 Nhạc";
    } else {
        bgMusic.pause();
        musicBtn.textContent = "🔇 Tắt";
    }
};

let currentRound = 0;
const totalRounds = 10;

// Danh sách từ + ảnh minh họa
const words = [
    { word: "apple", img: "assets/icons/apple.png" },
    { word: "car", img: "assets/icons/car.png" },
    { word: "cat", img: "assets/icons/cat.png" },
    { word: "fish", img: "assets/icons/fish.png" },

    { word: "dog", img: "assets/icons/dog.png" },
    { word: "bird", img: "assets/icons/bird.png" },
    { word: "banana", img: "assets/icons/banana.png" },
    { word: "orange", img: "assets/icons/orange.png" },
    { word: "grape", img: "assets/icons/grape.png" },
    { word: "milk", img: "assets/icons/milk.png" },
    { word: "egg", img: "assets/icons/egg.png" },
    { word: "tree", img: "assets/icons/tree.png" },
    { word: "house", img: "assets/icons/house.png" },
    { word: "ball", img: "assets/icons/ball.png" },
    { word: "shoe", img: "assets/icons/shoe.png" },
    { word: "cup", img: "assets/icons/cup.png" },
    { word: "star", img: "assets/icons/star.png" },
    { word: "sun", img: "assets/icons/sun.png" },
    { word: "water", img: "assets/icons/water.png" },
    { word: "juice", img: "assets/icons/juice.png" },
    { word: "cake", img: "assets/icons/cake.png" },
    { word: "phone", img: "assets/icons/phone.png" },
    { word: "train", img: "assets/icons/train.png" },
    { word: "book", img: "assets/icons/book.png" },
];

// Hàm đọc từ tiếng Anh
function speak(text) {
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "en-US";
    utter.rate = 0.9;   // tốc độ đọc
    utter.pitch = 1.1;  // giọng cao hơn dễ nghe
    speechSynthesis.speak(utter);
}

let score = 0;

// Lấy phần tử HTML
const imageContainer = document.getElementById("image-container");
const choicesBox = document.getElementById("choices");
const scoreBox = document.getElementById("score");

// Âm thanh
const soundCorrect = new Audio("sound-correct.wav");
const soundWrong = new Audio("sound-wrong.wav");


// ========================
// TẠO VÒNG CHƠI MỚI
// ========================
function newRound() {
    currentRound++;

    // Cập nhật progress bar
    const progress = document.getElementById("progress");
    progress.style.width = (currentRound / totalRounds) * 100 + "%";

    // Loading effect
    imageContainer.classList.add("loading");
    imageContainer.innerHTML = `<div class="spinner">⏳</div>`;

    setTimeout(() => {
        const item = words[Math.floor(Math.random() * words.length)];
        speak(item.word);


        // Hiện hình
        imageContainer.innerHTML = `
            <img src="${item.img}" class="game-image">
            <div class="question-word">Đây là…?</div>
        `;
        imageContainer.classList.remove("loading");

        renderChoices(item);

        // Nếu hết 10 câu
        if (currentRound === totalRounds) {
            setTimeout(() => {
                alert("🎉 Bé giỏi quá! Con đã hoàn thành 10 câu!");
                currentRound = 0;
                progress.style.width = "0%";
            }, 300);
        }

    }, 400);
}


// ========================
// TẠO 4 LỰA CHỌN
// ========================
function renderChoices(item) {
    let options = [item.word];

    while (options.length < 4) {
        const w = words[Math.floor(Math.random() * words.length)].word;
        if (!options.includes(w)) options.push(w);
    }

    options.sort(() => Math.random() - 0.5);

    choicesBox.innerHTML = "";
    options.forEach(opt => {
        const btn = document.createElement("button");
        btn.className = "choice-btn";
        btn.textContent = opt;

        btn.onclick = () => {
            speak(opt);

            const imgBox = document.querySelector(".game-image");

            if (opt === item.word) {
                // ÂM ĐÚNG
                soundCorrect.currentTime = 0;
                soundCorrect.play();

                score++;
                scoreBox.textContent = score;

                btn.classList.add("correct");
                imgBox.classList.add("image-correct");

                setTimeout(() => {
                    btn.classList.remove("correct");
                    imgBox.classList.remove("image-correct");
                    newRound();
                }, 500);

            } else {
                // ÂM SAI
                soundWrong.currentTime = 0;
                soundWrong.play();

                btn.classList.add("wrong");
                imgBox.classList.add("image-wrong");

                setTimeout(() => {
                    btn.classList.remove("wrong");
                    imgBox.classList.remove("image-wrong");
                }, 400);
            }
        };

        choicesBox.appendChild(btn);
    });
}

// ========================
// KHỞI ĐỘNG GAME
// ========================
newRound();
