const floatingLayer = document.getElementById("floating-layer");
const icons = ["🤍", "✨", "🌼", "💛", "🌸"];

function spawnFloatingIcon() {
  const el = document.createElement("span");
  el.className = "floating-item";
  el.textContent = icons[Math.floor(Math.random() * icons.length)];
  el.style.left = `${Math.random() * 96}%`;
  el.style.fontSize = `${14 + Math.random() * 14}px`;
  const duration = 7 + Math.random() * 6;
  el.style.animationDuration = `${duration}s`;

  floatingLayer.appendChild(el);
  setTimeout(() => el.remove(), duration * 1000);
}

setInterval(spawnFloatingIcon, 1100);

const revealEls = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.12 }
);

revealEls.forEach((el) => observer.observe(el));

const photoFrames = document.querySelectorAll(".photo-frame");
const photoModal = document.getElementById("photo-modal");
const modalImg = document.getElementById("modal-img");
const modalCaption = document.getElementById("modal-caption");
const closeModalBtn = document.getElementById("close-modal-btn");

photoFrames.forEach((frame) => {
  frame.addEventListener("click", () => {
    const img = frame.querySelector("img");
    modalImg.src = img.src;
    modalCaption.textContent = frame.dataset.caption || "";
    photoModal.classList.add("open");
  });
});

closeModalBtn.addEventListener("click", () => {
  photoModal.classList.remove("open");
});

photoModal.addEventListener("click", (e) => {
  if (e.target === photoModal) {
    photoModal.classList.remove("open");
  }
});

const memberData = {
  bapak: {
    title: "Untuk Bapak",
    text: "Terima kasih ya, Pak, buat setiap kerja keras, ketegasan, dan perhatian Bapak buat keluarga kita. Semoga Bapak selalu sehat, kuat, dan nggak lupa istirahat."
  },
  ibu: {
    title: "Untuk Ibu",
    text: "Makasih banyak ya, Bu, buat kasih sayang, doa, dan perhatian Ibu yang selalu bikin rumah hangat. Sehat-sehat terus ya, Bu."
  },
  kirana: {
    title: "Untuk Kirana",
    text: "Semangat terus ya, Kirana! Semoga langkahmu makin lancar, selalu ceria, dan jangan lupa jaga diri serta istirahat cukup."
  },
  kirani: {
    title: "Untuk Kirani",
    text: "Semangat juga buat Kirani! Semoga selalu dimudahkan segala urusannya, makin banyak hal baik yang datang, dan tetap jaga kesehatan ya."
  }
};

const tabBtns = document.querySelectorAll(".tab-btn");
const memberBox = document.getElementById("member-box");
const memberTitle = document.getElementById("member-title");
const memberText = document.getElementById("member-text");

tabBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    memberBox.classList.add("switching");
    setTimeout(() => {
      const key = btn.dataset.member;
      memberTitle.textContent = memberData[key].title;
      memberText.textContent = memberData[key].text;
      memberBox.classList.remove("switching");
    }, 180);
  });
});

const stories = [
  "Obrolan santai di rumah, tawa bareng Kirana dan Kirani, serta perhatian Ibu dan Bapak—semuanya selalu bikin rumah terasa paling nyaman.",
  "Di tengah kesibukan masing-masing, semoga kita selalu sempat saling menguatkan, saling peduli, dan meluangkan waktu buat kumpul.",
  "Doa terbaik buat Bapak, Ibu, Kirana, dan Kirani—semoga keluarga kita selalu rukun, sehat, dan dilindungi di setiap langkah."
];

let storyIndex = 0;
const storyText = document.getElementById("story-text");
const storyCounter = document.getElementById("story-counter");
const prevStoryBtn = document.getElementById("prev-story-btn");
const nextStoryBtn = document.getElementById("next-story-btn");

function renderStory() {
  storyText.style.opacity = "0";
  setTimeout(() => {
    storyText.textContent = `"${stories[storyIndex]}"`;
    storyCounter.textContent = `Slide ${storyIndex + 1} / ${stories.length}`;
    storyText.style.opacity = "1";
  }, 160);
}

prevStoryBtn.addEventListener("click", () => {
  storyIndex = (storyIndex - 1 + stories.length) % stories.length;
  renderStory();
});

nextStoryBtn.addEventListener("click", () => {
  storyIndex = (storyIndex + 1) % stories.length;
  renderStory();
});

renderStory();