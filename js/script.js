'use strict';

let slideIndex = 0;
showSlides(slideIndex);

function showSlides(index) {
    let slides = document.getElementsByClassName("slide");
    if (index >= slides.length) {
        slideIndex = 0;
    } else if (index < 0) {
        slideIndex = slides.length - 1;
    } else {
        slideIndex = index;
    }

    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";  
    }
    
    slides[slideIndex].style.display = "block";  
}

document.querySelector('.prev').addEventListener('click', function() {
    showSlides(slideIndex - 1);
});

document.querySelector('.next').addEventListener('click', function() {
    showSlides(slideIndex + 1);
});

const swiper = new Swiper('.swiper', {
    direction: 'horizontal',
    loop: true,
    slidesPerView: 4,
    spaceBetween: 10,
    centeredSlides: true,

    autoplay: {
        delay: 5000, 
        disableOnInteraction: false, 
    },
  
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },
  
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
  
    scrollbar: {
      el: '.swiper-scrollbar',
      direction: 'horizontal',
    },

    breakpoints: {
        // коли ширина вікна >= 1024px
        1450: {
            slidesPerView: 4,
            spaceBetween: 10,
        },
        // коли ширина вікна >= 768px
        768: {
            slidesPerView: 3,
            spaceBetween: 10,
        },
        // коли ширина вікна >= 640px
        640: {
            slidesPerView: 2,
            spaceBetween: 10,
        },

        0: {
            slidesPerView: 1,
            spaceBetween: 10,
        }
    }
});

const swiperNext = document.querySelector('.swiper').swiper;

swiper.slideNext();

function submitEmail() {
    const email = document.getElementById('email').value;

    if (email === '') {
        alert('Будь ласка, введіть свою електронну пошту');
        return;
    }

    console.log('Email: ' + email);

    alert('Дякуємо! Ваша електронна пошта успішно відправлена.');
}