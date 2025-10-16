const cartGrid = document.getElementById('cart-grid');
const cartTotal = document.getElementById('cart-total');
const checkoutBtn = document.getElementById('checkout-btn');

let cart = JSON.parse(localStorage.getItem('viperCart')) || [];

function renderCart() {
    cartGrid.innerHTML = '';
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;

        const div = document.createElement('div');
        div.classList.add('cart-item');
        div.innerHTML = `
            <img src="https://source.unsplash.com/100x100/?car" alt="${item.name}">
            <h3>${item.name}</h3>
            <p>₨${item.price.toLocaleString()}</p>
            <button onclick="removeItem(${index})">Remove</button>
        `;
        cartGrid.appendChild(div);
    });

    cartTotal.textContent = `Total: ₨${total.toLocaleString()}`;
}

function removeItem(index) {
    cart.splice(index, 1);
    localStorage.setItem('viperCart', JSON.stringify(cart));
    renderCart();
}

checkoutBtn.addEventListener('click', () => {
    if(cart.length === 0){
        alert("Your cart is empty!");
        return;
    }
    // Create message for Instagram DM
    let message = "Hello, I want to buy the following items:\n";
    cart.forEach(item => {
        message += `${item.name} - ₨${item.price.toLocaleString()}\n`;
    });

    // Instagram Direct link to your page
    const igLink = `https://www.instagram.com/direct/t/17847693516269095/`;

    // Open Instagram Direct message thread
    window.open(`${igLink}`, '_blank');

    // Optionally show alert with message
    alert("Please send this message on Instagram DM:\n\n" + message);

    localStorage.removeItem('viperCart'); // Clear cart
});

renderCart();
