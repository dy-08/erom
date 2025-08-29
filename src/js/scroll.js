let scrollEvent = () => {
    let wsy = window.scrollY;
    // 이벤트 발생구간
    // forEach 코드리펙토링 필요: 공통섹션잡기✅
    const ciFirstTriggerPoint = document.getElementById('main-slider').offsetTop + 150;
    const ciSecondTriggerPoint = ciFirstTriggerPoint + 300;
    const productFirstTriggerPoint = document.getElementById('company-identity').offsetTop + 140;
    const newsFirstTriggerPoint = productFirstTriggerPoint + 510;
    const newsSecondTriggerPoint = productFirstTriggerPoint + 610;
    const newsThirdTriggerPoint = productFirstTriggerPoint + 715;
    const newsFourthTriggerPoint = productFirstTriggerPoint + 790;
    const companyFirstTriggerPoint = productFirstTriggerPoint + 1350;
    const companySecondTriggerPoint = productFirstTriggerPoint + 1550;
    const companyThirdTriggerPoint = productFirstTriggerPoint + 1700;

    // 이벤트 발생 컨텐츠
    const ciFirstContent = document.getElementById('ciTextbox');
    const ciSecondContent = document.querySelectorAll('.ciListItems');
    const productFirstContent = document.querySelectorAll('.item');
    const newsFirstContent = document.querySelector('.newsErom');
    const newsSecondContent = document.querySelectorAll('.contents');
    const newsThirdContent = document.querySelector('.newsName');
    const companyFirstContent = document.querySelector('.companyKorean');
    const companySecondContent = document.querySelector('.companyEnglish');
    const companyThirdContent = document.querySelectorAll('.companyItem');
    // 01
    if (wsy > ciFirstTriggerPoint) {
        ciFirstContent.classList.add('animate');
        ciFirstContent.style.transform = 'scale(1)';
        ciFirstContent.style.opacity = '1';
    } else {
        ciFirstContent.style.transform = 'scale(0.6)';
        ciFirstContent.style.opacity = '0';
    }
    // 02
    if (wsy > ciSecondTriggerPoint) {
        ciSecondContent.forEach((item) => {
            if (!item.classList.contains('animate')) {
                item.classList.add('animate');
            }
        });
    } else {
        ciSecondContent.forEach((item) => {
            if (item.classList.contains('animate')) {
                item.classList.remove('animate');
            }
        });
    }
    // 03
    if (wsy > productFirstTriggerPoint) {
        productFirstContent.forEach((item) => {
            item.classList.add('animate');
        });
    } else {
        productFirstContent.forEach((item) => {
            item.classList.remove('animate');
        });
    }
    // 04 (News)
    if (wsy > newsFirstTriggerPoint) {
        newsFirstContent.classList.add('animate');
        newsSecondContent[0].classList.add('animate');
    } else {
        newsFirstContent.classList.remove('animate');
        newsSecondContent[0].classList.remove('animate');
    }
    if (wsy > newsSecondTriggerPoint) {
        newsThirdContent.classList.add('animate');
    } else {
        newsThirdContent.classList.remove('animate');
    }
    if (wsy > newsThirdTriggerPoint) {
        newsSecondContent[1].classList.add('animate');
    } else {
        newsSecondContent[1].classList.remove('animate');
    }
    if (wsy > newsFourthTriggerPoint) {
        newsSecondContent[2].classList.add('animate');
    } else {
        newsSecondContent[2].classList.remove('animate');
    }
    // 05
    if (wsy > companyFirstTriggerPoint) {
        companyFirstContent.classList.add('animate');
    } else {
        companyFirstContent.classList.remove('animate');
    }
    if (wsy > companySecondTriggerPoint) {
        companySecondContent.classList.add('animate');
    } else {
        companySecondContent.classList.remove('animate');
    }
    if (wsy > companyThirdTriggerPoint) {
        companyThirdContent.forEach((item, idx) => {
            item.style.transitionDelay = `0.${idx * 2}s`;
            item.classList.add('animate');
        });
    } else {
        companyThirdContent.forEach((item) => {
            item.style.transitionDelay = '0s';
            item.classList.remove('animate');
        });
    }
};
const companyThirdContent = document.querySelectorAll('.companyItem');
companyThirdContent.forEach((item) => {
    item.addEventListener('mouseenter', () => {
        item.style.transitionDelay = '0s';
    });

    item.addEventListener('mouseleave', () => {
        item.style.transitionDelay = '0s';
    });
});

window.addEventListener('scroll', scrollEvent);

document.addEventListener('DOMContentLoaded', () => {
    const firstSlide = document.querySelectorAll('.slideItembox')[1];
    setInterval(() => {
        firstSlide.classList.add('animate');
        firstSlide.style.transform = 'scale(1)';
        firstSlide.style.opacity = '1';
    }, 100);
});
