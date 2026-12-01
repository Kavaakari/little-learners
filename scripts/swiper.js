import Swiper from 'swiper'
import { Navigation } from 'swiper/modules'

export function initSliders() {
  const sliderWrappers = document.querySelectorAll('.js-slider-wrapper')
  
  sliderWrappers.forEach((wrapper) => {
    const swiperEl = wrapper.querySelector('.js-init-swiper')
    const prevBtn = wrapper.querySelector('.js-slider-prev')
    const nextBtn = wrapper.querySelector('.js-slider-next')
  
    if(!swiperEl) return
  
    const tabletSSlides = Number(swiperEl.dataset.slidesTabletS) || 1.5
    const tabletSlides = Number(swiperEl.dataset.slidesTablet) || 2
    const laptopSlides = Number(swiperEl.dataset.slidesLaptop) || 3
    const laptopSpace = Number(swiperEl.dataset.spaceLaptop) || 40
    const desktopSpace = Number(swiperEl.dataset.spaceDesktop) || 40
  
    new Swiper(swiperEl, {
      slidesPerView: 1,
      spaceBetween: 40,
      watchOverflow: false,
      simulateTouch: false,
  
      modules: [Navigation],
      navigation: {
        prevEl: prevBtn,
        nextEl: nextBtn,
      },
      breakpoints: {
        768: {
          slidesPerView: tabletSSlides,
        },
        1024: {
          slidesPerView: tabletSlides,
        },
        1440: {
          slidesPerView: laptopSlides,
          spaceBetween: laptopSpace,
        },
        1920: {
          slidesPerView: laptopSlides,
          spaceBetween: desktopSpace,
        },
      }
    })
  })
}