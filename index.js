// Select the slider elements
const swiperEl = document.querySelector('.mySwiper2');
const swiperThumbsEl = document.querySelector('.mySwiper');

// Configuration for the Thumbs slider (Bottom small images)
const thumbsParams = {
  spaceBetween: 10,
  slidesPerView: 4,
  freeMode: true,
  watchSlidesProgress: true,
};

// Configuration for the Main slider (Top large image)
const params = {
  spaceBetween: 10,
  navigation: true,
  thumbs: {
    swiper: swiperThumbsEl, // Link to the thumbs slider element
  },
};

// Assign parameters to the elements
Object.assign(swiperThumbsEl, thumbsParams);
Object.assign(swiperEl, params);

// Initialize the sliders
swiperThumbsEl.initialize();
swiperEl.initialize();



// Cart Sidebar Logic
const cartSidebar = document.getElementById('cartSidebar');
const closeCartBtn = document.getElementById('closeCart');
const cartImg = document.getElementById('cart-img');
const cartTitle = document.getElementById('cart-title');
const cartDesc = document.getElementById('cart-desc');

// Open sidebar on image click
swiperEl.addEventListener('click', (e) => {
  // Check if clicked element is an image inside a slide
  if (e.target.tagName === 'IMG' && e.target.closest('swiper-slide')) {
    const img = e.target;
    const title = img.getAttribute('data-title');
    const badge = img.getAttribute('data-badge');
    const src = img.src;

    cartImg.src = src;
    cartTitle.innerText = title || 'Perfume';
    cartDesc.innerText = badge || 'Premium Fragrance';
    cartSidebar.classList.add('active');
  }
});

// Close sidebar
closeCartBtn.addEventListener('click', () => {
  cartSidebar.classList.remove('active');
});