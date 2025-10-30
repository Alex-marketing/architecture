const menuBtn = document.querySelector('.header__burger');
const menuList = document.querySelector('.header__list');

menuBtn.addEventListener('click', () => {
  menuList.classList.toggle('active');
});