// Add to Cart Functionality
const buttons = document.querySelectorAll('.product-card button');

buttons.forEach(btn => {
    btn.addEventListener('click', () => {
        const name = btn.getAttribute('data-name');
        const price = parseInt(btn.getAttribute('data-price'));

        // Get existing cart
        let cart = JSON.parse(localStorage.getItem('viperCart')) || [];

        // Add product
        cart.push({ name, price });
        localStorage.setItem('viperCart', JSON.stringify(cart));

        alert(`${name} added to cart!`);
    });
});
