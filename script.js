// Elementleri seç
const billInput = document.getElementById("bill-amount");
const customTipInput = document.getElementById("custom-tip");
const peopleInput = document.getElementById("number-of-people");
const tipButtons = document.querySelectorAll(".tip-btn");
const tipAmountDisplay = document.getElementById("tip-amount");
const totalAmountDisplay = document.getElementById("total-amount");
const resetBtn = document.querySelector(".reset-btn");

// Değişkenler
let billAmount = 0;
let tipPercent = 0;
let customTipAmount = 0;
let numberOfPeople = 1;
let isCustomTip = false;

// Tip butonlarına tıklama
tipButtons.forEach((button) => {
  button.addEventListener("click", () => {
    // Tüm butonlardan active class'ını kaldır
    tipButtons.forEach((btn) => btn.classList.remove("active"));

    // Tıklanan butona active class ekle
    button.classList.add("active");

    // Tip yüzdesini al (% işaretini kaldır)
    tipPercent = parseFloat(button.textContent);

    // Custom tip modunu kapat
    isCustomTip = false;
    customTipAmount = 0;

    // Custom tip input'unu temizle
    customTipInput.value = "";

    // Hesapla
    calculate();
  });
});

// Bill input değiştiğinde
billInput.addEventListener("input", () => {
  billAmount = parseFloat(billInput.value) || 0;
  calculate();
});

// Custom tip input değiştiğinde (para birimi olarak)
customTipInput.addEventListener("input", () => {
  // Butonlardan active class'ı kaldır
  tipButtons.forEach((btn) => btn.classList.remove("active"));

  // Custom tip modunu aç
  isCustomTip = true;
  customTipAmount = parseFloat(customTipInput.value) || 0;

  // Hesapla
  calculate();
});

// Number of people input değiştiğinde
peopleInput.addEventListener("input", () => {
  numberOfPeople = parseFloat(peopleInput.value) || 0;
  const errorMsg = document.getElementById("people-error");
  const inputGroup = peopleInput.parentElement;

  // Eğer 0 veya boş ise hata göster
  if (numberOfPeople <= 0) {
    inputGroup.classList.add("error");
    errorMsg.style.display = "block";
    peopleInput.style.borderColor = "#E17055";
    peopleInput.style.color = "#E17055";
    return;
  } else {
    // Hata durumunu kaldır
    inputGroup.classList.remove("error");
    errorMsg.style.display = "none";
    peopleInput.style.borderColor = "";
    peopleInput.style.color = "";
    numberOfPeople = numberOfPeople < 1 ? 1 : numberOfPeople;
  }

  calculate();
});

// Ana hesaplama fonksiyonu
function calculate() {
  let totalTip = 0;

  // Custom tip mi yoksa yüzdelik mi?
  if (isCustomTip) {
    // Custom tip: Direkt para birimi
    totalTip = customTipAmount;
  } else {
    // Yüzdelik tip: Bill * yüzde / 100
    totalTip = (billAmount * tipPercent) / 100;
  }

  // Kişi başı tip miktarı
  const tipPerPerson = totalTip / numberOfPeople;

  // Kişi başı toplam tutar
  const totalPerPerson = (billAmount + totalTip) / numberOfPeople;

  // Ekrana yazdır
  tipAmountDisplay.textContent = `$${tipPerPerson.toFixed(2)}`;
  totalAmountDisplay.textContent = `$${totalPerPerson.toFixed(2)}`;

  // Reset butonunu aktif et
  if (billAmount > 0 || totalTip > 0) {
    resetBtn.disabled = false;
  } else {
    resetBtn.disabled = true;
  }
}

// Reset butonu
resetBtn.addEventListener("click", () => {
  // Tüm değerleri sıfırla
  billAmount = 0;
  tipPercent = 0;
  customTipAmount = 0;
  numberOfPeople = 1;
  isCustomTip = false;

  // Input'ları temizle
  billInput.value = "";
  customTipInput.value = "";
  peopleInput.value = "";

  // Butonlardan active class'ı kaldır
  tipButtons.forEach((btn) => btn.classList.remove("active"));

  // Ekranı sıfırla
  tipAmountDisplay.textContent = "$0.00";
  totalAmountDisplay.textContent = "$0.00";

  // Reset butonunu deaktif et
  resetBtn.disabled = true;
});

// Sayfa yüklendiğinde reset butonu deaktif
resetBtn.disabled = true;
