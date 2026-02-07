// Typing Animation
const text = ["Web Developer", "UI/UX Designer", "Freelancer"];
let index = 0;
let char = 0;
const typingEl = document.getElementById("typing");

function type() {
  if (char < text[index].length) {
    typingEl.innerHTML += text[index].charAt(char);
    char++;
    setTimeout(type, 100);
  } else {
    setTimeout(erase, 2000);
  }
}

function erase() {
  if (char > 0) {
    typingEl.innerHTML = text[index].substring(0, char - 1);
    char--;
    setTimeout(erase, 60);
  } else {
    index = (index + 1) % text.length;
    setTimeout(type, 500);
  }
}

type();

// Scroll Animation
const sections = document.querySelectorAll(".about, .skills, .projects");

window.addEventListener("scroll", () => {
  sections.forEach(sec => {
    const pos = sec.getBoundingClientRect().top;
    if (pos < window.innerHeight - 100) {
      sec.classList.add("show");
    }
  });
});
