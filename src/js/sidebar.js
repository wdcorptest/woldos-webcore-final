const button = document.querySelector('.upper-menu__burger')
const card = document.querySelector('.sidebar')
const buttonClose = document.querySelector('.sidebar__button-close')

button.addEventListener('click', () => {
  card.classList.add('sidebar--open')
});
buttonClose.addEventListener('click', () => {
    card.classList.remove('sidebar--open')
})