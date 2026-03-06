const productData = [
    {
        id: "kitchen",
        title: "Kitchen Accessories",
        description: "Premium tools and decor to elevate your culinary space.",
        items: [
            { name: "Marble Serving Board", price: 45.00, img: "assets/kitchen_1.png" },
            { name: "Gold-Plated Cutlery Set", price: 120.00, img: "assets/kitchen_2.png" },
            { name: "Minimalist Spice Jars", price: 35.00, img: "assets/kitchen_3.png" },
            { name: "Ceramic Mixing Bowls", price: 55.00, img: "assets/kitchen_4.png" }
        ]
    },
    {
        id: "living-room",
        title: "Living Room Decor",
        description: "Elegant pieces to bring warmth and sophistication to your living area.",
        items: [
            { name: "Velvet Throw Pillows", price: 28.00, img: "assets/living_1.png" },
            { name: "Abstract Sculptural Vase", price: 75.00, img: "assets/living_2.png" },
            { name: "Hand-Woven Rug", price: 250.00, img: "assets/living_3.png" },
            { name: "Modern Coffee Table Tray", price: 40.00, img: "assets/living_4.png" }
        ]
    },
    {
        id: "wall-art",
        title: "Wall Art",
        description: "Captivating visuals to complete your room's aesthetic.",
        items: [
            { name: "Minimalist Canvas Print", price: 85.00, img: "assets/art_1.png" },
            { name: "Gold Frame Abstract Art", price: 110.00, img: "assets/art_2.png" },
            { name: "Botanical illustration Set", price: 65.00, img: "assets/art_3.png" },
            { name: "Geometric Wall Sculpture", price: 95.00, img: "assets/art_4.png" }
        ]
    },
    {
        id: "lighting",
        title: "Lighting & Lamps",
        description: "Illuminate your home with our exclusive designer lighting.",
        items: [
            { name: "Brass Table Lamp", price: 140.00, img: "assets/lamp_1.png" },
            { name: "Minimalist Pendant Light", price: 180.00, img: "assets/lamp_2.png" },
            { name: "Ceramic Base Floor Lamp", price: 220.00, img: "assets/lamp_3.png" },
            { name: "Atmospheric Wall Sconce", price: 90.00, img: "assets/lamp_4.png" }
        ]
    }
];

// Shopping Cart State
let cartCount = 0;

function init() {
    renderSections();
    setupCartButtons();
    setupNavbarScroll();
}

function renderSections() {
    const container = document.getElementById('products-container');

    productData.forEach(section => {
        const sectionHtml = `
            <section id="${section.id}" class="category-section">
                <div class="section-header">
                    <h2 class="section-title">${section.title}</h2>
                    <p>${section.description}</p>
                </div>
                <div class="products-grid">
                    ${section.items.map(item => `
                        <div class="product-card">
                            <div class="img-container">
                                <img src="${item.img}" alt="${item.name}" class="product-image" onerror="this.src='https://placehold.co/400x400/e0e0e0/ffffff?text=Image+Coming+Soon'">
                            </div>
                            <div class="product-info">
                                <h3 class="product-title">${item.name}</h3>
                                <p class="product-price">$${item.price.toFixed(2)}</p>
                                <button class="add-to-cart">Add to Cart</button>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </section>
        `;
        container.insertAdjacentHTML('beforeend', sectionHtml);
    });
}

function setupCartButtons() {
    // Event delegation for dynamically added buttons
    document.body.addEventListener('click', function (e) {
        if (e.target && e.target.classList.contains('add-to-cart')) {
            cartCount++;
            document.querySelector('.cart-count').innerText = cartCount;

            // Visual feedback
            const btn = e.target;
            const originalText = btn.innerText;
            btn.innerText = "Added!";
            btn.style.backgroundColor = "var(--primary-color)";
            btn.style.color = "#fff";

            setTimeout(() => {
                btn.innerText = originalText;
                btn.style.backgroundColor = "transparent";
                btn.style.color = "var(--primary-color)";
            }, 1000);
        }
    });
}

function setupNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = "var(--shadow-md)";
            navbar.style.background = "rgba(255, 255, 255, 0.95)";
        } else {
            navbar.style.boxShadow = "none";
            navbar.style.background = "var(--glass-bg)";
        }
    });
}

// Run initialization when DOM is loaded
document.addEventListener('DOMContentLoaded', init);
