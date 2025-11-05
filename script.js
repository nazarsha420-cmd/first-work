const text = "Hi, I'm Nazar shah sharami.";
const typingElement = document.getElementById('typing-text');
let index = 0;

function typeWriter() {
  if (index < text.length) {
    typingElement.textContent += text.charAt(index);
    index++;
    setTimeout(typeWriter, 100);
  }
}

window.onload = () => {
  typeWriter();

  // Trigger fade-in animations
  const fadeEls = document.querySelectorAll('.fade-in');
  fadeEls.forEach((el, i) => {
    setTimeout(() => {
      el.style.animationDelay = `${i * 0.5 + 1}s`;
      el.classList.add('visible');
    }, 0);
  });
};



