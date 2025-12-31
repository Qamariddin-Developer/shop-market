import { getApi } from "./async.js";

let main2_box2 = document.querySelector('.main2_box2');
let main2_button1 = document.querySelector('.main2_button1');
let main1_button1 = document.querySelector('.main1_button1');
let productLink = document.querySelector('.productLink');
let yourBag = document.querySelector('.yourBag');
let x = document.querySelector('.x');
let main1_img1 = document.querySelector('.main1_img1');
let aboutLink = document.querySelector('.aboutLink');

export function get(data) {
    main2_box2.innerHTML = '';

    for (let i = 0; i < Math.min(3, data.length); i++) {
        let box2_cont1 = document.createElement('div');
        box2_cont1.classList.add('box2_cont1');

        let img = document.createElement('img');
        img.src = data[i].image;
        img.classList.add('productImgs');

        let p1 = document.createElement('p');
        p1.innerHTML = data[i].name;
        p1.classList.add('main2_p12');

        let p2 = document.createElement('p');
        p2.innerHTML = `$${data[i].price}`;
        p2.classList.add('main2_p13');

        let moreSvg = document.createElement('span');
        moreSvg.classList.add('moreSvg');
        moreSvg.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
  <path stroke-linecap="round" stroke-linejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
</svg>`;

        moreSvg.onclick = () => {
            localStorage.setItem('product', JSON.stringify(data[i]));
            window.location.href = 'http://127.0.0.1:5501/totalInfo/info.html';
        };

        let inBasket = document.createElement('span');
        inBasket.classList.add('inBasket');
        inBasket.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
  <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
</svg>`;

        inBasket.onclick = () => {
            addToCart(data[i]);
            yourBag.showModal();
        };

        box2_cont1.append(img, p1, p2, moreSvg, inBasket);
        main2_box2.append(box2_cont1);
    }
}

function addToCart(element) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    let existingProduct = cart.find(item => item.name === element.name);

    if (existingProduct) {
        existingProduct.quantity += 1;
    } else {
        element.quantity = 1;
        cart.push(element);
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartDOM();
}

function updateCartDOM() {
    let cartItems = JSON.parse(localStorage.getItem('cart')) || [];
    let newCont = document.querySelector('.newCont');
    
    newCont.innerHTML = '';

    if (cartItems.length === 0) {
        newCont.innerHTML = '<p>Your bag is empty.</p>';
        return;
    }

    cartItems.forEach(item => {
        let productSection = document.createElement('div');
        productSection.classList.add('productSection');

        let imgCont = document.createElement('div');
        imgCont.classList.add('imgCont');
        let img = document.createElement('img');
        img.src = item.image; 
        img.alt = item.name;
        img.classList.add('productImg');
        imgCont.appendChild(img);

        let valueCont = document.createElement('div');
        valueCont.classList.add('valueCont');

        let prodName = document.createElement('p');
        prodName.classList.add('prodName');
        prodName.textContent = item.name;

        let prodPrice = document.createElement('p');
        prodPrice.classList.add('prodPrice');
        prodPrice.textContent = `$${parseFloat(item.price).toFixed(2)}`;

        let counter = document.createElement('div');
        counter.classList.add('counter');

        let plus = document.createElement('span');
        plus.classList.add('plus');
        plus.textContent = '+';
        plus.onclick = () => increaseQuantity(item.name);

        let num = document.createElement('span');
        num.classList.add('num');
        num.textContent = item.quantity;

        let minus = document.createElement('span');
        minus.classList.add('minus');
        minus.textContent = '-';
        minus.onclick = () => decreaseQuantity(item.name);

        counter.append(plus, num, minus);

        valueCont.append(prodName, prodPrice, counter);

        productSection.append(imgCont, valueCont);

        newCont.appendChild(productSection);
    });

    let summarySection = document.createElement('div');
    summarySection.classList.add('summarySection');

    let totalPriceElement = document.createElement('p');
    totalPriceElement.classList.add('totalPrice');
    totalPriceElement.textContent = `Total: $${calculateTotalPrice().toFixed(2)}`;

    let checkoutButton = document.createElement('button');
    checkoutButton.classList.add('checkoutButton');
    checkoutButton.textContent = 'Check Out';

    checkoutButton.onclick = () => {
        yourBag.close();
        if (calculateTotalPrice() > 0) {
            alert('Your orders were successfully done!');
        } else {
            alert('Your bag is empty!');
        }
    };

    summarySection.append(totalPriceElement, checkoutButton);
    newCont.appendChild(summarySection);
}

function increaseQuantity(productName) {
    let cart = JSON.parse(localStorage.getItem('cart'));
    let product = cart.find(item => item.name === productName);
    product.quantity += 1;
    localStorage.setItem('cart', JSON.stringify(cart)); 
    updateCartDOM();
}

function decreaseQuantity(productName) {
    let cart = JSON.parse(localStorage.getItem('cart'));
    let product = cart.find(item => item.name === productName);

    if (product.quantity > 1) {
        product.quantity -= 1;
    } else {
        cart = cart.filter(item => item.name !== productName); 
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartDOM();
}

function calculateTotalPrice() {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

window.onload = () => {
    updateCartDOM();
};

x.onclick = () => {
    yourBag.close();
};

main1_img1.onclick = () => {
    yourBag.showModal();
};


getApi();
