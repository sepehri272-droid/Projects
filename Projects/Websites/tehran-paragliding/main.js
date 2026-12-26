// شماره واتساپ دایی (با کد ایران 98 و بدون صفر اول)
const WHATSAPP_NUMBER = "989125464037";

// باز و بسته شدن منوی موبایل
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
}

// ارسال فرم پرواز تفریحی به واتساپ
const tafrihiForm = document.getElementById("tafrihiForm");
if (tafrihiForm) {
  tafrihiForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;
    const weight = document.getElementById("weight").value;
    const count = document.getElementById("count").value;
    const notes = document.getElementById("notes").value || "ندارد";

    const message = `سلام، درخواست رزرو پرواز تفریحی دارم:%0A` +
      `👤 نام: ${name}%0A` +
      `📞 شماره تماس: ${phone}%0A` +
      `⚖️ وزن: ${weight} کیلوگرم%0A` +
      `👥 تعداد نفرات: ${count}%0A` +
      `📝 توضیحات: ${notes}`;

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank");
  });
}

// ارسال فرم مشاوره دوره آموزشی به واتساپ
const amoozeshForm = document.getElementById("amoozeshForm");
if (amoozeshForm) {
  amoozeshForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("cName").value;
    const phone = document.getElementById("cPhone").value;
    const level = document.getElementById("cLevel").value;

    const message = `سلام، درخواست مشاوره برای ثبت‌نام دوره آموزشی دارم:%0A` +
      `👤 نام: ${name}%0A` +
      `📞 شماره تماس: ${phone}%0A` +
      `🎓 دوره: ${level}`;

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank");
  });
}

// ارسال فرم تماس با ما به واتساپ
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("contactName").value;
    const phone = document.getElementById("contactPhone").value;
    const msg = document.getElementById("contactMsg").value;

    const message = `سلام، پیام جدید از صفحه تماس با ما:%0A` +
      `👤 نام: ${name}%0A` +
      `📞 شماره تماس: ${phone}%0A` +
      `💬 پیام: ${msg}`;

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank");
  });
}