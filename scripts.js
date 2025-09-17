// small interactions for accordion, slider, menu, and form
document.getElementById('year').textContent = new Date().getFullYear();

// Accordion
document.querySelectorAll('.acc-toggle').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.parentElement;
    const panel = item.querySelector('.acc-panel');
    const currentlyActive = document.querySelector('.acc-item.active');
    if(currentlyActive && currentlyActive !== item){
      currentlyActive.classList.remove('active');
      currentlyActive.querySelector('.acc-panel').style.maxHeight = null;
    }
    item.classList.toggle('active');
    if(item.classList.contains('active')){
      panel.style.maxHeight = panel.scrollHeight + 'px';
    } else {
      panel.style.maxHeight = null;
    }
  });
});
// initialize first
document.querySelectorAll('.acc-item').forEach(it=>{
  if(it.classList.contains('active')){
    const pnl = it.querySelector('.acc-panel');
    pnl.style.maxHeight = pnl.scrollHeight + 'px';
  }
});

// Testimonials slider basic
let slideIndex = 0;
const slides = document.querySelectorAll('.testi-slide');
function showSlide(n){
  slides.forEach(s=>s.classList.remove('active'));
  slides[n].classList.add('active');
}
document.querySelector('.testi-next').addEventListener('click', ()=>{
  slideIndex = (slideIndex + 1) % slides.length; showSlide(slideIndex);
});
document.querySelector('.testi-prev').addEventListener('click', ()=>{
  slideIndex = (slideIndex - 1 + slides.length) % slides.length; showSlide(slideIndex);
});
showSlide(0);

// menu toggle (mobile)
const menuToggle = document.querySelector('.menu-toggle');
menuToggle && menuToggle.addEventListener('click', ()=>{
  document.querySelector('.main-nav').classList.toggle('open');
});

// contact form submit (demo)
function submitForm(e){
  e.preventDefault();
  alert('Message sent — this is a demo. Integrate with your backend or email service.');
  e.target.reset();
}
