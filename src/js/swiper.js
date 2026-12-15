import Swiper from 'swiper'
import { Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'

if (window.matchMedia('(max-width: 767px)').matches) {
  new Swiper('.swiper', {
    modules: [Pagination],
    direction: 'horizontal',
    loop: true,
    slidesPerView: 'auto',
    pagination: {
      el: '.swiper-pagination'
    }
  })
}
