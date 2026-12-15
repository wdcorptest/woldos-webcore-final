const button = document.querySelector('.content-box__toggle')
const buttonText = document.querySelector('.content-box__toggle-text')
const card = document.querySelector('.content-box__paragraph-second.hide')

button.addEventListener('click', () => {
  card.classList.toggle('hide')
  button.classList.toggle('is-open')

  if (card.classList.contains('hide')) {
    buttonText.textContent = 'Читать далее'
  } else {
    buttonText.textContent = 'Скрыть'
  }
})
