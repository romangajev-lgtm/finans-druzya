const amountButtons = Array.from(document.querySelectorAll(".amount-card"));
const selectedAmount = document.querySelector("#selectedAmount");
const selectedNote = document.querySelector("#selectedNote");
const confirmButton = document.querySelector("#confirmContribution");
const statusMessage = document.querySelector("#statusMessage");
const scrollButtons = Array.from(document.querySelectorAll("[data-scroll-target]"));
const revealItems = Array.from(document.querySelectorAll(".reveal"));

const formatRub = (value) => `${new Intl.NumberFormat("ru-RU").format(value)} ₽`;

let currentAmount = 500;
let currentNote = "Стандартный дружеский взнос.";

const renderSelectedAmount = () => {
  selectedAmount.textContent = formatRub(currentAmount);
  selectedNote.textContent = currentNote;
};

const setSelectedAmount = (button) => {
  amountButtons.forEach((item) => {
    const isSelected = item === button;
    item.classList.toggle("is-selected", isSelected);
    item.setAttribute("aria-pressed", String(isSelected));
  });

  currentAmount = Number(button.dataset.amount);
  currentNote = button.dataset.note || "Сумма готова к утверждению.";
  statusMessage.classList.remove("is-success");
  statusMessage.textContent = "Сбор открыт. Осталось нажать кнопку с уверенным выражением лица.";
  confirmButton.textContent = "Подтвердить взнос";

  renderSelectedAmount();
};

amountButtons.forEach((button) => {
  button.addEventListener("click", () => setSelectedAmount(button));
});

confirmButton?.addEventListener("click", () => {
  statusMessage.classList.add("is-success");
  statusMessage.textContent = `Взнос ${formatRub(currentAmount)} отмечен. Финансовый отдел друзей удовлетворен.`;
  confirmButton.textContent = "Взнос подтвержден";
});

scrollButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const targetId = button.dataset.scrollTarget;
    const target = document.getElementById(targetId);

    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.2,
    rootMargin: "0px 0px -40px 0px",
  }
);

revealItems.forEach((item) => observer.observe(item));

window.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("is-ready");
  renderSelectedAmount();
});
