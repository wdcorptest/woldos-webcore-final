const button = document.querySelector('.brands__toggle')
const wrapper = document.querySelector('.brands-block__swiper .swiper-wrapper')
const buttonText = document.querySelector('.brands__toggle-text')

button.addEventListener('click', () => {
  button.classList.toggle('is-open')
  wrapper.classList.toggle('swiper-wrapper--open')

  if (button.classList.contains('is-open')) {
    buttonText.textContent = 'Скрыть'
  } else {
    buttonText.textContent = 'Показать все'
  }
})
