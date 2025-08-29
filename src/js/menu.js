function showMenu() {
    //   document.querySelector('body').classList.add('fix');
    document.getElementById('main-menu').classList.add('top');
    document.getElementById('closeBox').style.display = 'block';
    document.querySelector('body').classList.add('fix');

    // 로고 트렌지션효과
    document.getElementById('headerLogo').src = './assets/images/logo_w.png';
    document.getElementById('headerLogo').style.opacity = 0;
    document.getElementById('headerLogo').offsetWidth;
    document.getElementById('headerLogo').style.opacity = 1;
    document.getElementById('headerLogo').style.transition = 'all 0.5s linear';
    document.getElementById('headerLogo').style.transitionDelay = '0.5s';

    // 메뉴 트렌지션효과
    // span1
    document.getElementById('span1').style.transition = 'all 0.5s linear';
    document.getElementById('span1').style.transitionDelay = '0.3s';
    document.getElementById('span1').style.width = 0;
    // span3
    document.getElementById('span3').style.transform = 'scaleX(0)';
    document.getElementById('span3').style.transition = 'all 0.3s linear';
    document.getElementById('span3').style.transitionDelay = '0.3s';
    // span2
    document.getElementById('span2').style.transition = 'all 0.3s ease-in-out';
    document.getElementById('span2').style.transitionDelay = '0.3s';
    document.getElementById('span2').style.opacity = 0;
    // span4
    document.getElementById('span4').style.transition = 'all 0.2s ease-in';
    document.getElementById('span4').style.transitionDelay = '0.9s';
    document.getElementById('span4').style.opacity = 1;
    document.getElementById('span4').style.transform = 'rotate(45deg) scaleX(1)';
    // span5
    document.getElementById('span5').style.transition = 'all 0.2s ease-in';
    document.getElementById('span5').style.transitionDelay = '0.9s';
    document.getElementById('span5').style.opacity = 1;
    document.getElementById('span5').style.transform = 'rotate(135deg) scaleX(1)';
}

function closeMenu() {
    // 로고 트렌지션 효과 복구
    document.getElementById('headerLogo').style.transition = 'none';
    document.getElementById('headerLogo').style.zIndex = 900;
    document.getElementById('headerLogo').src = './assets/images/logo_g.png';

    // 메뉴 트렌지션효과
    // span4
    document.getElementById('span4').style.transition = 'none';
    document.getElementById('span4').style.transitionDelay = '0';
    document.getElementById('span4').style.opacity = 0;
    document.getElementById('span4').style.transform = 'rotate(0) scaleX(0)';
    // span5
    document.getElementById('span5').style.transition = 'all 0.2s ease-in';
    document.getElementById('span5').style.transitionDelay = '0.9s';
    document.getElementById('span5').style.opacity = 0;
    document.getElementById('span5').style.transform = 'rotate(180deg) scaleX(0)';
    // span1
    document.getElementById('span1').style.transition = 'all 0.5s linear';
    document.getElementById('span1').style.transitionDelay = '0.3s';
    document.getElementById('span1').style.width = '32px';
    // span3
    document.getElementById('span3').style.transform = 'scaleX(1)';
    document.getElementById('span3').style.transition = 'all 0.3s linear';
    document.getElementById('span3').style.transitionDelay = '0.3s';
    // span2
    document.getElementById('span2').style.transition = 'all 0.3s ease-in-out';
    document.getElementById('span2').style.transitionDelay = '0.3s';
    document.getElementById('span2').style.opacity = 1;

    document.querySelector('body').classList.remove('fix');
    document.getElementById('main-menu').classList.remove('top');
    document.getElementById('closeBox').style.display = 'none';
}

// 푸터메뉴 토글기능
const footMenu = document.querySelector('.familySite');
footMenu.addEventListener('click', () => {
    if (!footMenu.classList.contains('animate')) {
        document.querySelector('.familySiteBox').classList.toggle('animate');
    }
});
