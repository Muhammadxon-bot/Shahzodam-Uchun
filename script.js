const body = document.body;
const main = document.querySelector(".site-main");
const startButton = document.querySelector("#startButton");
const musicButton = document.querySelector("#musicToggle");
const musicLabel = document.querySelector(".music-label");
const audio = document.querySelector("#romanticAudio");
const photo = document.querySelector("#couplePhoto");
const memoriesGrid = document.querySelector("#memoriesGrid");
const scrollProgress = document.querySelector("#scrollProgress");
const openingTitle = document.querySelector(".opening-content h1");
const finalStrongLine = document.querySelector(".final-card h2 strong");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const memoryPhotos = [
  "photo_11_2026-05-23_00-35-10.jpg",
  "photo_12_2026-05-23_00-35-10.jpg",
  "photo_13_2026-05-23_00-35-10.jpg",
  "photo_16_2026-05-23_00-46-52.jpg",
  "photo_17_2026-05-23_00-46-52.jpg",
  "photo_19_2026-05-23_00-46-52.jpg",
  "photo_20_2026-05-23_00-35-10.jpg",
  "photo_21_2026-05-23_00-46-52.jpg",
  "photo_23_2026-05-23_00-35-10.jpg",
  "photo_24_2026-05-23_00-35-10.jpg",
  "photo_25_2026-05-23_00-35-10.jpg",
  "photo_26_2026-05-23_00-46-52.jpg",
  "photo_27_2026-05-23_00-46-52.jpg",
  "photo_29_2026-05-23_00-35-10.jpg",
  "photo_32_2026-05-23_00-46-52.jpg",
  "photo_35_2026-05-23_00-35-10.jpg",
  "photo_35_2026-05-23_00-46-52.jpg",
  "photo_36_2026-05-23_00-46-52.jpg",
  "photo_38_2026-05-23_00-46-52.jpg",
  "photo_39_2026-05-23_00-46-52.jpg",
  "photo_40_2026-05-23_00-35-10.jpg",
  "photo_40_2026-05-23_00-46-52.jpg",
  "photo_41_2026-05-23_00-46-53.jpg",
  "photo_46_2026-05-23_00-35-10.jpg",
  "photo_47_2026-05-23_00-35-10.jpg",
];

let musicIsPlaying = false;
let scrollTicking = false;

const splitAnimatedLetters = (element) => {
  if (!element || prefersReducedMotion || element.dataset.split === "true") return;

  const text = element.textContent || "";
  element.dataset.split = "true";
  element.setAttribute("aria-label", text);
  element.textContent = "";

  [...text].forEach((char, index) => {
    if (char === " ") {
      element.append(document.createTextNode(" "));
      return;
    }

    const span = document.createElement("span");
    span.className = "opening-title-char";
    span.style.setProperty("--char-index", index);
    span.setAttribute("aria-hidden", "true");
    span.textContent = char;
    element.append(span);
  });
};

const splitFinalWords = (element) => {
  if (!element || prefersReducedMotion || element.dataset.split === "true") return;

  const text = element.textContent || "";
  let wordIndex = 0;
  element.dataset.split = "true";
  element.setAttribute("aria-label", text);
  element.textContent = "";

  text.split(/(\s+)/).forEach((part) => {
    if (!part.trim()) {
      element.append(document.createTextNode(part));
      return;
    }

    const span = document.createElement("span");
    span.className = "final-word";
    span.style.setProperty("--word-index", wordIndex);
    span.setAttribute("aria-hidden", "true");
    span.textContent = part;
    element.append(span);
    wordIndex += 1;
  });
};

const triggerRipple = (button) => {
  if (!button || prefersReducedMotion) return;

  button.classList.remove("is-rippling");
  void button.offsetWidth;
  button.classList.add("is-rippling");
  window.setTimeout(() => button.classList.remove("is-rippling"), 560);
};

const updateScrollProgress = () => {
  if (!scrollProgress) return;

  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
  scrollProgress.style.transform = `scaleX(${Math.min(Math.max(progress, 0), 1)})`;
};

const buildMemoriesGallery = () => {
  if (!memoriesGrid) return;

  const fragment = document.createDocumentFragment();

  memoryPhotos.forEach((filename, index) => {
    const figure = document.createElement("figure");
    figure.className = "memory-card reveal";
    figure.style.setProperty("--delay", `${(index % 6) * 45}ms`);

    const image = document.createElement("img");
    image.src = `public/images/memories/${filename}`;
    image.alt = `Shahzodam Bilan Xotira Rasmi ${index + 1}`;
    image.loading = "lazy";
    image.decoding = "async";

    const caption = document.createElement("figcaption");
    caption.textContent = `Xotira ${String(index + 1).padStart(2, "0")}`;

    figure.append(image, caption);
    fragment.append(figure);
  });

  memoriesGrid.append(fragment);
};

buildMemoriesGallery();
splitAnimatedLetters(openingTitle);
splitFinalWords(finalStrongLine);

const revealItems = document.querySelectorAll(".reveal");

const setMusicState = (isPlaying) => {
  musicIsPlaying = isPlaying;
  musicButton?.setAttribute("aria-pressed", String(isPlaying));
  musicButton?.classList.toggle("is-playing", isPlaying);
  if (musicLabel) {
    musicLabel.textContent = isPlaying ? "Musiqani To‘xtatish" : "Musiqani Yoqish";
  }
};

const playMusic = async () => {
  if (!audio) return false;

  try {
    await audio.play();
    setMusicState(true);
    return true;
  } catch {
    setMusicState(false);
    return false;
  }
};

const pauseMusic = () => {
  if (!audio) return;
  audio.pause();
  setMusicState(false);
};

startButton?.addEventListener("click", () => {
  triggerRipple(startButton);
  body.classList.add("entered");
  main?.removeAttribute("aria-hidden");
  playMusic();

  window.setTimeout(() => {
    document.querySelector(".hero")?.scrollIntoView({ block: "start" });
  }, 480);
});

musicButton?.addEventListener("click", () => {
  triggerRipple(musicButton);
  if (musicIsPlaying) {
    pauseMusic();
  } else {
    playMusic();
  }
});

audio?.addEventListener("pause", () => setMusicState(false));
audio?.addEventListener("play", () => setMusicState(true));
audio?.addEventListener("ended", () => setMusicState(false));

photo?.addEventListener("error", () => {
  photo.classList.add("is-missing");
  photo.alt = "";
});

photo?.addEventListener("load", () => {
  photo.classList.remove("is-missing");
});

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    {
      rootMargin: "0px 0px -12% 0px",
      threshold: 0.18,
    },
  );

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

updateScrollProgress();

window.addEventListener(
  "scroll",
  () => {
    if (scrollTicking) return;
    scrollTicking = true;

    window.requestAnimationFrame(() => {
      updateScrollProgress();
      scrollTicking = false;
    });
  },
  { passive: true },
);

window.addEventListener("resize", updateScrollProgress);
