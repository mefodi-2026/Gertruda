const screens = document.querySelectorAll(".screen");
const nextButtons = document.querySelectorAll("[data-next]");

const currentDateElement = document.getElementById("currentDate");

const yesButton = document.getElementById("yesButton");
const thinkButton = document.getElementById("thinkButton");

const modalOverlay = document.getElementById("modalOverlay");
const modalClose = document.getElementById("modalClose");
const modalTitle = document.getElementById("modalTitle");
const modalText = document.getElementById("modalText");
const modalAction = document.getElementById("modalAction");

const confettiCanvas = document.getElementById("confettiCanvas");
const confettiContext = confettiCanvas.getContext("2d");

let confettiPieces = [];
let confettiAnimationId = null;

function showScreen(screenId) {
  screens.forEach((screen) => {
    screen.classList.remove("active");
  });

  const nextScreen = document.getElementById(screenId);

  if (nextScreen) {
    nextScreen.classList.add("active");
  }
}

nextButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const nextScreenId = button.getAttribute("data-next");
    showScreen(nextScreenId);
  });
});

function setCurrentDate() {
  if (!currentDateElement) {
    return;
  }

  const date = new Date();

  const formattedDate = new Intl.DateTimeFormat("ru-RU", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);

  currentDateElement.textContent =
    formattedDate.charAt(0).toUpperCase() + formattedDate.slice(1);
}

function openModal(type) {
  if (type === "yes") {
    modalTitle.textContent = "Ты сделала меня самым (не)счастливым человеком!";
    modalText.textContent =
      "Спасибо за твоё «да». Я обещаю беречь тебя, поддерживать тебя и любить каждый день пока не выйду в окно... С этого момента начинается наша новая история.";
    modalAction.textContent = "Выйти в окно!";
    modalAction.onclick = showEnding;

    modalOverlay.classList.add("active");
    startConfetti();
    return;
  }

  modalTitle.textContent = "Тогда тебе придеться выйти в окно...";
  modalText.textContent =
    "Но я всё равно буду любить тебя. Может быть, ты всё-таки скажешь «да» и нажмёшь на ту красивую кнопку? ❤️";
  modalAction.textContent = "Хорошо, я согласна";
  modalAction.onclick = () => {
    closeModal();
    setTimeout(() => {
      openModal("yes");
    }, 250);
  };

  modalOverlay.classList.add("active");
}

function closeModal() {
  modalOverlay.classList.remove("active");
  stopConfetti();
}

function showEnding() {
  closeModal();

  const endingScreen = document.getElementById("endingScreen");

  if (endingScreen) {
    endingScreen.classList.add("active");
  }
}

yesButton.addEventListener("click", () => {
  openModal("yes");
});

thinkButton.addEventListener("click", () => {
  openModal("think");
});

modalClose.addEventListener("click", closeModal);

modalOverlay.addEventListener("click", (event) => {
  if (event.target === modalOverlay) {
    closeModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeModal();
  }
});

function resizeConfettiCanvas() {
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
}

function createConfettiPiece() {
  const colors = ["#c6a15b", "#7b2e2e", "#ffffff", "#f7f1e8"];

  return {
    x: Math.random() * confettiCanvas.width,
    y: Math.random() * -confettiCanvas.height,
    size: Math.random() * 8 + 5,
    color: colors[Math.floor(Math.random() * colors.length)],
    speedY: Math.random() * 3 + 2,
    speedX: Math.random() * 2 - 1,
    rotation: Math.random() * 360,
    rotationSpeed: Math.random() * 8 - 4,
  };
}

function startConfetti() {
  resizeConfettiCanvas();
  confettiPieces = [];

  for (let i = 0; i < 90; i += 1) {
    confettiPieces.push(createConfettiPiece());
  }

  if (confettiAnimationId) {
    cancelAnimationFrame(confettiAnimationId);
  }

  animateConfetti();

  setTimeout(() => {
    stopConfetti();
  }, 4500);
}

function animateConfetti() {
  confettiContext.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

  confettiPieces.forEach((piece) => {
    piece.y += piece.speedY;
    piece.x += piece.speedX;
    piece.rotation += piece.rotationSpeed;

    if (piece.y > confettiCanvas.height + 20) {
      piece.y = -20;
      piece.x = Math.random() * confettiCanvas.width;
    }

    confettiContext.save();
    confettiContext.translate(piece.x, piece.y);
    confettiContext.rotate((piece.rotation * Math.PI) / 180);
    confettiContext.fillStyle = piece.color;
    confettiContext.fillRect(
      -piece.size / 2,
      -piece.size / 2,
      piece.size,
      piece.size * 0.6
    );
    confettiContext.restore();
  });

  confettiAnimationId = requestAnimationFrame(animateConfetti);
}

function stopConfetti() {
  if (confettiAnimationId) {
    cancelAnimationFrame(confettiAnimationId);
    confettiAnimationId = null;
  }

  confettiContext.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
}

window.addEventListener("resize", resizeConfettiCanvas);

setCurrentDate();
resizeConfettiCanvas();