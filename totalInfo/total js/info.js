document.addEventListener('DOMContentLoaded', () => {
    let product = JSON.parse(localStorage.getItem('product'));


    let mainCont = document.querySelector('.mainCont');

    let container = document.createElement('div');
    container.classList.add('container');

    let imgCont = document.createElement('div');
    imgCont.classList.add('imgCont');

    let img = document.createElement('img');
    img.src = product.image;
    img.alt = product.name;
    img.classList.add('productImg');

    imgCont.appendChild(img);

    let infoCont = document.createElement('div');
    infoCont.classList.add('infoCont');

    let prodName = document.createElement('h2');
    prodName.classList.add('prodName');
    prodName.innerText = product.name;

    let prodBy = document.createElement('h3');
    prodBy.classList.add('prodBy');
    prodBy.innerText = product.author;

    let priceCont = document.createElement('div');
    priceCont.classList.add('priceCont');

    let prodPrice = document.createElement('h3');
    prodPrice.classList.add('prodPrice');
    prodPrice.innerText = `$${product.price}`;

    let color = document.createElement('span');
    color.classList.add('color');
    color.style.backgroundColor = product.color;

    let infoText = document.createElement('p');
    infoText.classList.add('infoText');
    infoText.innerText = product.info;

    let addToCart = document.createElement('button');
    addToCart.classList.add('addToCart');
    addToCart.innerText = 'Add to Cart';

    priceCont.append(prodPrice, color);

    infoCont.append(prodName, prodBy, priceCont, infoText, addToCart);

    container.append(imgCont, infoCont);
    mainCont.appendChild(container);
});













