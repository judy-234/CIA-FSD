
window.onload = function(){

    let count =
    document.querySelectorAll(".product").length;

    let productCount =
    document.getElementById("productCount");

    if(productCount){
        productCount.innerHTML =
        "🛍 Products Available: " + count;
    }

};


function addToCart(productName, price){

    alert(productName + " added to cart!");

    let cart =
    JSON.parse(localStorage.getItem("cart")) || [];

    cart.push({
        name: productName,
        price: price
    });

    localStorage.setItem("cart",
    JSON.stringify(cart));

}


function searchProducts(){

    let input =
    document.getElementById("searchInput")
    .value.toLowerCase();

    let products =
    document.querySelectorAll(".product");

    products.forEach(product=>{

        let name =
        product.querySelector("h3")
        .innerText.toLowerCase();

        if(name.includes(input)){
            product.style.display="block";
        }
        else{
            product.style.display="none";
        }

    });

}


function toggleDarkMode(){

    document.body.classList.toggle("dark-mode");

}



function validateContact(){

    alert("Message Sent Successfully!");

    return true;

}



function greetUser(){

    let hour = new Date().getHours();

    if(hour < 12){
        alert("🌞 Good Morning!");
    }
    else if(hour < 18){
        alert("☀️ Good Afternoon!");
    }
    else{
        alert("🌙 Good Evening!");
    }

}