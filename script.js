let slideIndex;
const getGalleryItems = () => document.querySelectorAll('.gallery-item');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const captionText = document.getElementById('caption');
const body = document.body;

function openLightbox(originalIndex) {
    const visibleItems = Array.from(document.querySelectorAll('.gallery-item:not(.hidden)'));
    const clickedItem = document.querySelector(`.gallery-item[data-index="${originalIndex}"]`);
    const itemIndex = visibleItems.indexOf(clickedItem);
    if (itemIndex === -1) return;
    slideIndex = itemIndex;
    showSlides(slideIndex);
    lightbox.classList.add('open');
    body.style.overflow = 'hidden';
}

function closeLightbox(event) {
    if (event.target === lightbox || event.target.classList.contains('close-btn')) {
        lightbox.classList.remove('open');
        body.style.overflow = '';
    }
}

function plusSlides(n, event) {
    event.stopPropagation();
    showSlides(slideIndex += n);
}

function showSlides(n) {
    const visibleImages = Array.from(document.querySelectorAll('.gallery-item:not(.hidden) img'));
    if (visibleImages.length === 0) return;

    if (n >= visibleImages.length) slideIndex = 0;
    else if (n < 0) slideIndex = visibleImages.length - 1;

    const currentImage = visibleImages[slideIndex];
    lightboxImg.style.animation = 'none';
    void lightboxImg.offsetWidth;
    lightboxImg.style.animation = '';
    lightboxImg.src = currentImage.src;
    captionText.innerHTML = currentImage.alt;
}

function filterImages(category, bgColorClass) {
    const allItems = getGalleryItems();
    document.querySelectorAll('.filters button').forEach(btn => btn.classList.remove('active'));
    document.querySelector(`.filters button[onclick*="'${category}'"]`).classList.add('active');
    body.className = '';
    body.classList.add(bgColorClass);

    allItems.forEach(item => {
        item.classList.remove('visible');
        item.classList.add('hidden');
    });

    setTimeout(() => {
        const itemsToShow = Array.from(allItems).filter(item =>
            category === 'all' || item.classList.contains(category)
        );
        itemsToShow.forEach((item, index) => {
            item.classList.remove('hidden');
            setTimeout(() => { item.classList.add('visible'); }, index * 100);
        });
    }, 50);
}

window.onload = () => filterImages('all', 'bg-all');

document.addEventListener('keydown', function(e) {
    if (lightbox.classList.contains('open')) {
        if (e.key === 'ArrowRight') { e.preventDefault(); plusSlides(1, e); }
        else if (e.key === 'ArrowLeft') { e.preventDefault(); plusSlides(-1, e); }
        else if (e.key === 'Escape') closeLightbox({target: lightbox});
    }
});
