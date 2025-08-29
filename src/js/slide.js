const slideBox = document.querySelector('.slideWrap');
let totalImage = slideBox.querySelectorAll('.slideItembox').length;
let slideOffset = 100 / totalImage;
let currentX = slideOffset;
let page = 1;
const currentPage = document.querySelector('.currentPage');
const totalPage = document.querySelector('.totalPage');
const pageDisplay = document.querySelector('.pageDisplay');
let displayOffset = 100 / (totalImage - 2);
let displayWidth = displayOffset;
let id;

function next() {
    clearInterval(id);

    page++;
    currentX += slideOffset;
    displayWidth += displayOffset;

    if (displayWidth > 100) {
        displayWidth = displayOffset;
    }

    if (page > totalImage - 1) {
        slideBox.style.transition = 'none';
        currentX = slideOffset;
        page = 1;
        slideBox.style.transform = `translateX(-${currentX}%)`;

        slideBox.offsetHeight;

        slideBox.style.transition = 'transform 0.5s linear';
        currentX += slideOffset;
        page++;
    }
    currentPage.innerText = `0${page === 6 ? 1 : page}`;
    totalPage.innerText = `0${totalImage - 2}`;
    slideBox.style.transition = 'all 0.5s linear';
    slideBox.style.transform = `translateX(-${currentX}%)`;
    pageDisplay.style.width = `${displayWidth}%`;
}
function prev(e) {
    clearInterval(id);

    currentX -= slideOffset;
    page--;
    displayWidth -= displayOffset;

    if (displayWidth < displayOffset) {
        displayWidth = displayOffset * 5;
    }
    if (page < 0) {
        slideBox.style.transition = 'none';
        currentX = slideOffset * 5;
        page = totalImage - 2;
        slideBox.style.transform = `translateX(-${currentX}%)`;

        slideBox.offsetHeight;

        slideBox.style.transition = 'transform 0.5s linear';
        currentX -= slideOffset;
        page--;
    }
    currentPage.innerText = `0${page === 0 ? 5 : page}`;
    totalPage.innerText = `0${totalImage - 2}`;
    slideBox.style.transition = 'all 0.5s linear';
    slideBox.style.transform = `translateX(-${currentX}%)`;
    pageDisplay.style.width = `${displayWidth}%`;
}
function loop() {
    page++;
    currentX += slideOffset;
    displayWidth += displayOffset;

    if (displayWidth > 100) {
        displayWidth = displayOffset;
    }

    if (page > totalImage - 1) {
        slideBox.style.transition = 'none';
        currentX = slideOffset;
        page = 1;
        slideBox.style.transform = `translateX(-${currentX}%)`;

        slideBox.offsetHeight;

        slideBox.style.transition = 'transform 0.5s linear';
        currentX += slideOffset;
        page++;
    }
    currentPage.innerText = `0${page === 6 ? 1 : page}`;
    totalPage.innerText = `0${totalImage - 2}`;
    slideBox.style.transition = 'all 0.5s linear';
    slideBox.style.transform = `translateX(-${currentX}%)`;
    pageDisplay.style.width = `${displayWidth}%`;
}

document.addEventListener('DOMContentLoaded', () => {
    pageDisplay.style.width = `${displayWidth}%`;
    slideBox.style.transform = `translateX(-${currentX}%)`;
    id = setInterval(loop, 3000);
});
