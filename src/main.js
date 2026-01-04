import './style.scss';
import { TweenMax } from 'gsap';
import Swiper from 'swiper';
import { Navigation, Pagination, Scrollbar, Autoplay } from 'swiper/modules'; 
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import 'swiper/css/autoplay';

var swiper = new Swiper('.section--01 .swiper-container', {
  modules: [Navigation, Pagination, Autoplay],
  speed: 800,
  loop: true,
  watchSlidesProgress: true,
  // autoplay: {// 自動再生
  //   delay: 5000,
  //   disableOnInteraction: false,// ユーザーが操作しても自動再生を止めない
  // },
  navigation: {// 前へ、次へボタン
    nextEl: '.section--01 .swiper-button-next',
    prevEl: '.section--01 .swiper-button-prev',
  },
  pagination: {// ページネーション
    el: '.section--01 .swiper-pagination',
    clickable: true,
  },
  on: {
    progress: (slider) => {

      slider.slides.forEach((v) => {

        let slideProgress = v.progress;
        let innerOffset = slider.width * 0.5;
        let innerTranslate = slideProgress * innerOffset;
        
        TweenMax.set(v.querySelector('.section--01 .slide-inner'), {
          x: innerTranslate,
        });
        TweenMax.set(v.querySelector('.section--01 .slide-title'), {
          x: -innerTranslate * 0.3,
        });
        TweenMax.set(v.querySelector('.section--01 p'), {
          x: -innerTranslate * 0.3,
        });
      });
    },
    touchStart: (slider) => {

      slider.slides.forEach((v) => {

        v.style.transition = '';
      });
    },
    setTransition: (slider, speed) => {

      slider.slides.forEach((v) => {

        v.style.transition = speed + 'ms';
        v.querySelector('.section--01 .slide-inner').style.transition = speed + 'ms';
        v.querySelector('.section--01.slide-title').style.transition = speed + 'ms';
        v.querySelector('.section--01 p').style.transition = speed + 'ms';
      });
    }
  }
});

const swiper2 = new Swiper('.section--02 .swiper-container', {
  modules: [Scrollbar],
  slidesPerView: 1,
  spaceBetween: 10,
  freeMode: true,
  scrollbar: {
    el: '.section--02 .swiper-scrollbar',
    hide: false,      
    draggable: true,  
    snapOnRelease: false 
  },
  navigation: {// 前へ、次へボタン
    nextEl: '.section--02 .swiper-button-next',
    prevEl: '.section--02 .swiper-button-prev',
  },
  breakpoints: {
    640: {// ウィンドウサイズ640px以上
      slidesPerView: 2,
      spaceBetween: 20,
    },
    1024: {// ウィンドウサイズ1024px以上
      slidesPerView: 4,
      spaceBetween: 30,
    },
  },
});
