// DOM Elements
const searchToggle = document.getElementById('searchToggle');
const searchBar = document.getElementById('searchBar');
const closeSearch = document.getElementById('closeSearch');
const searchInput = document.getElementById('searchInput');
const searchButton = document.querySelector('.search-btn');
const tags = document.querySelectorAll('.tag');
const cartIcon = document.getElementById('cartIcon');
const cartSidebar = document.getElementById('cartSidebar');
const closeCart = document.getElementById('closeCart');
const cartOverlay = document.getElementById('cartOverlay');
const mobileToggle = document.getElementById('mobileToggle');
const mobileMenu = document.getElementById('mobileMenu');
const mobileLinks = document.querySelectorAll('.mobile-link');
const navLinks = document.querySelectorAll('.nav-link');
const courseEnrollButtons = document.querySelectorAll('.course-card .btn-outline');
const cartItemsContainer = document.querySelector('.cart-items');
const cartTotalPrice = document.querySelector('.total-price');
const cartCount = document.querySelector('.cart-count');
const newsletterForm = document.querySelector('.newsletter');
const categorySelect = document.querySelector('.category-select');
const heroSearchInput = document.querySelector('.hero-search input');
const heroSearchButton = document.querySelector('.hero-search .btn-lg');

// Cart State
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let cartTotal = 0;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    updateCart();
    
    // Set current year in footer
    document.querySelector('.footer-bottom p').innerHTML = 
        document.querySelector('.footer-bottom p').innerHTML.replace('2024', new Date().getFullYear());
});

// Search Toggle
searchToggle.addEventListener('click', () => {
    searchBar.classList.add('active');
    searchInput.focus();
});

closeSearch.addEventListener('click', () => {
    searchBar.classList.remove('active');
    searchInput.value = '';
});

searchButton.addEventListener('click', performSearch);
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') performSearch();
});

// Tag suggestions
tags.forEach(tag => {
    tag.addEventListener('click', () => {
        searchInput.value = tag.textContent;
        searchInput.focus();
    });
});

// Mobile Menu Toggle
mobileToggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
    mobileToggle.querySelector('i').classList.toggle('fa-bars');
    mobileToggle.querySelector('i').classList.toggle('fa-times');
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!mobileMenu.contains(e.target) && !mobileToggle.contains(e.target)) {
        mobileMenu.classList.remove('active');
        mobileToggle.querySelector('i').classList.add('fa-bars');
        mobileToggle.querySelector('i').classList.remove('fa-times');
    }
});

// Active link handling
function setActiveLink(links, clickedLink) {
    links.forEach(link => link.classList.remove('active'));
    clickedLink.classList.add('active');
}

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        setActiveLink(navLinks, link);
        if (window.innerWidth <= 768) {
            mobileMenu.classList.remove('active');
        }
    });
});

mobileLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        setActiveLink([...navLinks, ...mobileLinks], link);
        mobileMenu.classList.remove('active');
        mobileToggle.querySelector('i').classList.add('fa-bars');
        mobileToggle.querySelector('i').classList.remove('fa-times');
    });
});

// Course Enrollment
courseEnrollButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        const courseCard = button.closest('.course-card');
        const courseTitle = courseCard.querySelector('h3').textContent;
        const coursePrice = parseFloat(courseCard.querySelector('.current').textContent.replace('$', ''));
        const courseImage = courseCard.querySelector('img').src;
        
        addToCart(courseTitle, coursePrice, courseImage);
        
        // Animation feedback
        button.innerHTML = '<i class="fas fa-check"></i> Added!';
        button.classList.add('btn-primary');
        button.classList.remove('btn-outline');
        
        setTimeout(() => {
            button.innerHTML = '<i class="fas fa-shopping-cart"></i> Enroll';
            button.classList.remove('btn-primary');
            button.classList.add('btn-outline');
        }, 2000);
    });
});

// Cart Functions
function addToCart(title, price, image) {
    const existingItem = cart.find(item => item.title === title);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            title,
            price,
            image,
            quantity: 1
        });
    }
    
    updateCart();
    showCartNotification();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

function updateCart() {
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Update cart items display
    cartItemsContainer.innerHTML = '';
    cartTotal = 0;
    
    cart.forEach((item, index) => {
        cartTotal += item.price * item.quantity;
        
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-img">
                <img src="${item.image}" alt="${item.title}">
            </div>
            <div class="cart-item-info">
                <h4>${item.title}</h4>
                <p>$${item.price} × ${item.quantity}</p>
            </div>
            <button class="cart-item-remove" onclick="removeFromCart(${index})">
                <i class="fas fa-trash"></i>
            </button>
        `;
        cartItemsContainer.appendChild(cartItem);
    });
    
    // Update total price
    cartTotalPrice.textContent = `$${cartTotal.toFixed(2)}`;
    
    // Save to localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
}

function showCartNotification() {
    cartIcon.style.transform = 'scale(1.2)';
    setTimeout(() => {
        cartIcon.style.transform = 'scale(1)';
    }, 300);
}

// Cart Sidebar Toggle
cartIcon.addEventListener('click', () => {
    cartSidebar.classList.add('active');
    cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
});

closeCart.addEventListener('click', () => {
    cartSidebar.classList.remove('active');
    cartOverlay.classList.remove('active');
    document.body.style.overflow = '';
});

cartOverlay.addEventListener('click', () => {
    cartSidebar.classList.remove('active');
    cartOverlay.classList.remove('active');
    document.body.style.overflow = '';
});

// Search Functionality
function performSearch() {
    const query = searchInput.value.trim();
    if (query) {
        alert(`Searching for: "${query}"`);
        searchBar.classList.remove('active');
        searchInput.value = '';
        // In a real application, you would redirect or filter content
        // window.location.href = `/search?q=${encodeURIComponent(query)}`;
    }
}

// Hero Search
heroSearchButton.addEventListener('click', () => {
    const query = heroSearchInput.value.trim();
    const category = categorySelect.value;
    
    if (query) {
        alert(`Searching for "${query}" in ${category || 'all categories'}`);
        // In a real application, implement search logic
    }
});

heroSearchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        heroSearchButton.click();
    }
});

// Newsletter Subscription
newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const emailInput = newsletterForm.querySelector('input[type="email"]');
    const email = emailInput.value.trim();
    
    if (email && validateEmail(email)) {
        alert(`Thank you for subscribing with: ${email}`);
        emailInput.value = '';
        // In a real application, you would send this to your backend
    } else {
        alert('Please enter a valid email address.');
    }
});

// Email validation
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Add scroll effect to header
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    const header = document.querySelector('header');
    
    if (currentScroll > lastScroll && currentScroll > 100) {
        header.style.transform = 'translateY(-100%)';
    } else {
        header.style.transform = 'translateY(0)';
    }
    
    lastScroll = currentScroll;
});

// Animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.feature-card, .course-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
});