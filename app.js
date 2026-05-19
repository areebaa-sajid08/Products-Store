fetch('https://fakestoreapi.com/products')
    .then((responses) => responses.json())
    .then((allData) => {
        // console.log(allData)
        // console.log(allData[0].category);
        // console.log(allData[0].description);
        // console.log(allData[0].image);
        // console.log(allData[0].price);
        // console.log(allData[0].title);
        let products = document.getElementById("products");

        allData.forEach((product) => {
            products.innerHTML += ` 
               <div class="card">
               <img src="${product.image}" width = "150">
               <h2>${product.title}</h2>
               <h3>${product.category}</h3>
               <h4>${product.price}</h4>
               <button onclick="addToCart('${product.price}', '${product.title}')">Add To Cart</button>
            </div>`
        })

    })
    .catch((anyError) => console.log(anyError));

function addToCart(ProductTitle, productPrice) {
    Swal.fire({
        title: "Added to Cart! 🛒",
        text: `${ProductTitle} - ${productPrice} has been added`,
        icon: "success",
        timer: 3000,
        showConfirmButton: false,
        background: '#fff',
        iconColor: '#FF385C'
    });
}