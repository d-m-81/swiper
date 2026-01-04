import './style.scss';
import { TweenMax } from 'gsap';
import Swiper from 'swiper';
import { Navigation, Pagination, Autoplay } from 'swiper/modules'; 
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/autoplay';

var swiper = new Swiper('.swiper-container', {
  modules: [Navigation, Pagination, Autoplay],
  speed: 800,
  loop: true,
  watchSlidesProgress: true,
  autoplay: {// 自動再生
    delay: 5000,// 3秒ごとにスライド
    disableOnInteraction: false,// ユーザーが操作しても自動再生を止めない
  },
  navigation: {// 前へ、次へボタン
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  pagination: {// ページネーション
    el: '.swiper-pagination',
    clickable: true,
  },
  on: {
    progress: (slider) => {

      slider.slides.forEach((v) => {

        let slideProgress = v.progress;
        let innerOffset = slider.width * 0.5;
        let innerTranslate = slideProgress * innerOffset;
        
        TweenMax.set(v.querySelector('.slide-inner'), {
          x: innerTranslate,
        });
        TweenMax.set(v.querySelector('.slide-title'), {
          x: -innerTranslate * 0.3,
        });
        TweenMax.set(v.querySelector('p'), {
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
        v.querySelector('.slide-inner').style.transition = speed + 'ms';
        v.querySelector('.slide-title').style.transition = speed + 'ms';
        v.querySelector('p').style.transition = speed + 'ms';
      });
    }
  }
});