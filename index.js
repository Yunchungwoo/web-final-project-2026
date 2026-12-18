function setButtonLabel(button, text) {
    document.querySelector('label[for="' + button.id + '"]').textContent = text;
}

const themeBtn = document.querySelector('#theme-btn');

themeBtn.addEventListener('click', function () {
    const isDark = document.body.classList.toggle('dark-mode');
    setButtonLabel(themeBtn, isDark ? '다크 모드 끄기' : '다크 모드 켜기');
});

// Menu Animation
const mobileMenuBtn = document.querySelector('#small-menu-btn');
const siteHeader = document.querySelector('#header');
const menuItems = siteHeader.querySelectorAll('#menu > li');

mobileMenuBtn.addEventListener('click', function() {
    const isOpen = siteHeader.classList.toggle('menu-open');
    setButtonLabel(mobileMenuBtn, isOpen ? '메뉴 닫기' : '메뉴 열기');

    gsap.fromTo(menuItems, { y: -12, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.25, stagger: 0.05,
        overwrite: true, clearProps: 'transform,opacity'
    });
});

// 모바일 메뉴에서 링크를 누르면 메뉴를 닫는다
document.querySelector('#menu').addEventListener('click', function (e) {
    if (e.target.closest('a') && siteHeader.classList.contains('menu-open')) {
        mobileMenuBtn.click();
    }
});

const story = document.querySelector('#main-scroll-down-target');
const storySpeed = 650;
const storyControls = story.querySelector('.story-controls');
const storyCount = storyControls.querySelector('[data-story-count]');
const storyPrevBtn = storyControls.querySelector('.cycle-prev');
const storyNextBtn = storyControls.querySelector('.cycle-next');
const storyPlayBtn = storyControls.querySelector('.cycle-toggle');

story.classList.add('story-swiper-ready');

// Swiper 라이브러리 - Main-Story - Section
const storyMainImage = new Swiper('.main-story-img.swiper', {
    effect: 'slide',
    speed: storySpeed,
    allowTouchMove: false,
    a11y: false
});

const storySubImage = new Swiper('.main-story-subimg.swiper', {
        effect: 'slide',
        speed: storySpeed,
        allowTouchMove: false,
        a11y: false
});

const storyText = new Swiper('.main-story-txt .main-story-txt-slider', {
    effect: 'fade',
    fadeEffect: { crossFade: true },
    speed: storySpeed,
    rewind: true,
    simulateTouch: false,
    touchEventsTarget: 'container',
    threshold: 45,
    touchAngle: 39,
    noSwipingSelector: 'a',
    autoplay: {
        delay: 5000,
        disableOnInteraction: false,
        pauseOnMouseEnter: true
    },
    a11y: false,
    on: {
        slideChange: updateSlides
    }
});

function updateSlides(swiper) {
    storyMainImage.slideTo(swiper.realIndex);
    storySubImage.slideTo(swiper.realIndex);

    // 현재 슬라이드수 / 전체 슬라이드수 표시
    const current = swiper.realIndex + 1;
    const total = swiper.slides.length;
    storyCount.textContent = '0' + current + ' / ' + '0' + total;
}

// 이전 / 다음 버튼 (참고: https://swiperjs.com/swiper-api#method-swiper-slideTo)
storyPrevBtn.addEventListener('click', function () {
    storyText.slidePrev();
});
storyNextBtn.addEventListener('click', function () {
    storyText.slideNext();
});

storyPlayBtn.addEventListener('click', function () {
    const isPlaying = storyPlayBtn.classList.toggle('is-playing');

    if (isPlaying) {
        storyText.autoplay.start();
    } else {
        storyText.autoplay.stop();
    }
    setButtonLabel(storyPlayBtn, '이야기 자동 재생 ' + (isPlaying ? '정지' : '시작'));
});

storyControls.classList.add('story-controls-ready');

// // GSAP 라이브러리 - Main-Story-Image/SubImage
gsap.registerPlugin(ScrollTrigger);
const storyMotion = gsap.matchMedia();

// pc/태블릿버전 스크롤 속도 설정
storyMotion.add('(width > 768px)', function () {
    const imageMotion = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
            trigger: '#main-scroll-down-target',
            start: 'top bottom',
            end: 'bottom top-=400px',
            scrub: true
        }
    });
    imageMotion.fromTo(document.querySelector('.main-story-img'), { y: 120 }, { y: -180 }, 0);
    imageMotion.fromTo(document.querySelector('.main-story-subimg'), { y: -350 }, { y: -100 }, 0);
    imageMotion.fromTo(story.querySelector('.story-parallax-logo'), { x: 200 }, { x: -500 }, 0);
});

storyMotion.add('(max-width: 768px)', function () {
const imageMotion = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
        trigger: '#main-scroll-down-target',
        start: 'top bottom',
        end: 'bottom top',
        scrub: true
    }
});

imageMotion.fromTo(document.querySelector('.main-story-img'), { x: 200 }, { x: -40 }, 0);
imageMotion.fromTo(document.querySelector('.main-story-subimg'), { x: -550 }, { x: 250 }, 0);
});


function renderSlideButton(index, className) {
    return '<button type="button" class="' + className + '" title="' + (index + 1) + '번 슬라이드로 이동"></button>';
}

// 자동 재생 토글 공통: 재생 중에는 Ⅱ(정지), 정지 중에는 ▶(재생)을 표시
function setupAutoplayToggle(button, swiper, name) {
    const icon = button.querySelector('span');

    button.addEventListener('click', function () {
        const autoplay = swiper.autoplay;

        if (autoplay.running) {
            autoplay.stop();
        } else {
            autoplay.start();
        }
        icon.textContent = autoplay.running ? 'Ⅱ' : '▶';
        setButtonLabel(button, name + ' 자동 재생 ' + (autoplay.running ? '정지' : '시작'));
    });
}

// // Swiper 라이브러리 - Main-Visual-Hero - Section
const heroSwiper = new Swiper('.main-visual-slider', {
        loop: true,
        effect: 'fade',
        fadeEffect: { crossFade: true },
        speed: 900,
        autoplay: {
                delay: 5000,
                disableOnInteraction: false,
            },
        pagination: {
            el: '.main-visual-slider .swiper-pagination',
            clickable: true,
            renderBullet: renderSlideButton
        },
        a11y: false
});

setupAutoplayToggle(document.querySelector('.hero-toggle'), heroSwiper, '메인 비주얼');


// // Swiper 라이브러리 - Main-Collections - Section
    const collections = document.querySelector('#collection');
    const playBtn = collections.querySelector('.main-sellers-toggle');
    const collectionsSwiper = new Swiper('.main-sellers-slider', {
        loop: true,
        effect: 'fade',
        fadeEffect: {
            crossFade: true
        },
        speed: 600,
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
        },
        navigation: {
            prevEl: collections.querySelector('.main-sellers-prev'),
            nextEl: collections.querySelector('.main-sellers-next')
        },
        a11y: false
    });

    setupAutoplayToggle(playBtn, collectionsSwiper, '컬렉션');


    // // Swiper 라이브러리 - Main-Product - Section
    new Swiper('.main-promotion-list', {
        slidesPerView: 3,
        slidesPerGroup: 3,
        spaceBetween: 10,
        speed: 550,
        loop: true,
        grid: {
            rows: 2,
            fill: 'column'
        },
        breakpoints: {
            769: {
                slidesPerView: 4,
                slidesPerGroup: 1,
                grid: {
                    rows: 1
                },
                spaceBetween: 14,
                pagination: {
                    enabled: false
                }
            }
        },
        autoplay: {
            delay: 4000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true
        },
        pagination: {
            el: '.product-pagination',
            clickable: true,
            renderBullet: renderSlideButton
        },
        a11y: false
    });
