const products = [
    {
        name: "Laptop",
        price: 50000,
        image: "images/laptop.jpg",
        description: "Gaming Laptop"
    },
    {
        name: "Smartphone",
        price: 25000,
        image: "images/phone.jpg",
        description: "Android Phone"
    },
    {
        name: "Headphones",
        price: 2000,
        image: "images/headphones.jpg",
        description: "Wireless Headphones"
    }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function displayProducts(list){

    let output="";

    list.forEach(product=>{

        output+=`
        <div class="product-card">

            <img src="${product.image}">

            <h2>${product.name}</h2>

            <h3>₹${product.price}</h3>

            <p>${product.description}</p>

            <button onclick="addToCart('${product.name}')">
                Add to Cart
            </button>

        </div>
        `;

    });

    document.getElementById("products").innerHTML=output;

    updateCart();

}

function addToCart(name){

    const product=products.find(p=>p.name===name);

    cart.push(product);

    localStorage.setItem("cart",JSON.stringify(cart));

    updateCart();

    alert(name+" added to cart");

}

function updateCart(){

    document.getElementById("cartCount").innerHTML=cart.length;

}

function searchProducts(){

    const value=document.getElementById("search").value.toLowerCase();

    const filtered=products.filter(product=>
        product.name.toLowerCase().includes(value)
    );

    displayProducts(filtered);

}

displayProducts(products);