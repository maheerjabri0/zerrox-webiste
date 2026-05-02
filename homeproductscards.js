const productcontainer = document.querySelector('.productcontainer');
const shoptemplate = document.querySelector('#shop-template');


export const showproductscontainer = () => {
    if(!products)
    {
        return;
    }   
    products.forEach(product => {
        const clone = document.importNode(shoptemplate.content, true);
        clone.querySelector('.product-img').src = product.image;
        clone.querySelector('.product-name').textContent = product.name;
        clone.querySelector('.product-desc').textContent = product.discription;
        clone.querySelector('.product-price').textContent = product.price;
        clone.querySelector('.product-stock').textContent = product.stock;
        clone.querySelector('.product-quantity').textContent = product.quantity;
        productcontainer.appendChild(clone);
    });
    }