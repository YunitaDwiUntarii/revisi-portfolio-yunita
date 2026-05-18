// ACTIVE SIDEBAR

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

window.onscroll = () => {

  let current = "";

  sections.forEach(section => {

    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;

    if(pageYOffset >= sectionTop - 200){
      current = section.getAttribute("id");
    }

  });

  navLinks.forEach(link => {

    link.classList.remove("active");

    if(link.getAttribute("href") === "#" + current){
      link.classList.add("active");
    }

  });

};



// TYPING ANIMATION

const text = "Welcome to my Portfolio! I am part of SMKN Tengaran Family. Thank you for Clicking My Portfolio!";

const typingText = document.querySelector(".typing-text");

let index = 0;

function typeText(){

  if(index < text.length){

    typingText.textContent += text.charAt(index);

    index++;

    setTimeout(typeText, 50);

  }

}

typeText();


const roles = [
  "UI/UX Designer",
  "Web Developer"
];

const roleText = document.querySelector(".role-text");

let roleIndex = 0;

if (roleText) {

  roleText.textContent = roles[0];
  roleText.style.opacity = 1;
  roleText.style.transform = "translateY(0)";

  function changeRole() {

    roleText.style.opacity = 0;
    roleText.style.transform = "translateY(10px)";

    setTimeout(() => {

      roleIndex = (roleIndex + 1) % roles.length;
      roleText.textContent = roles[roleIndex];

      roleText.style.opacity = 1;
      roleText.style.transform = "translateY(0)";

    }, 500);
  }

  setInterval(changeRole, 2500);
}

// ANIMATION SCROLL

const cards = document.querySelectorAll(".card");

const observer = new IntersectionObserver(entries => {

  entries.forEach(entry => {

    if(entry.isIntersecting){
      entry.target.classList.add("show");
    }

  });

});

cards.forEach(card => {
  observer.observe(card);
});

