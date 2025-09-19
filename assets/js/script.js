
const modal = document.querySelector('.modal');
const modalImg = document.querySelector('.modal img');
document.querySelectorAll('.gallery img, .hero-mock img').forEach(img => {
  img.addEventListener('click', () => {
    modalImg.src = img.src;
    modal.classList.add('open');
  });
});
modal.addEventListener('click', () => modal.classList.remove('open'));
