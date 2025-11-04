const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (pageYOffset >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(li => {
    li.classList.remove("active");
    if (li.getAttribute("href").includes(current)) {
      li.classList.add("active");
    }
  });
});


document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".container").forEach(el => {
    el.style.opacity = "1";
  });
});

const BOT_TOKEN = "8415832172:AAEyQcz5HSnpfyx6HNs8qkFnjosdVD9qPfM";
const CHAT_ID = "1210529592";

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".container").forEach(el => {
    el.style.opacity = "1";
  });

  const form = document.querySelector(".contact-form");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const message = `
      New message from Eternal Portfolio:
      Name: ${document.getElementById("name").value}
      Email: ${document.getElementById("email").value}
      Message: ${document.getElementById("message").value}
    `;

    await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: CHAT_ID,
        text: message
      })
    });

    alert("Message sent successfully!");
    form.reset();
  });
});

const burger = document.querySelector(".burger");
const nav = document.querySelector(".nav-links");

burger.addEventListener("click", () => {
  nav.classList.toggle("show");
});
