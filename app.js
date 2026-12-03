const products = [
    {
        imoji: "🎈",
        name: "Balloons",
        price: 850, qty: 10
    },
    {
        imoji: "🎊",
        name: "Banners",
        price: 1200, qty: 10
    },
    {
        imoji: "🕯️",
        name: "Candles",
        price: 250, qty: 10
    },
    {
        imoji: "🎁",
        name: "Gift Box",
        price: 950, qty: 10
    },
    {
        imoji: "🥳",
        name: "Party Hats",
        price: 300, qty: 10
    }
];

// const newProducts = [];

localStorage.setItem("products", JSON.stringify(products));

// localStorage.clear()


function btnAddToCart(index) {
    let qty = document.getElementById("lblCount" + index);

    if (qty != null) {
        if (Number(qty.innerHTML) < products[index].qty) {
            qty.innerHTML = Number(qty.innerHTML) + 1;
        }
    } else {
        document.getElementById("lblCurrentOrder").innerHTML += `
            <div class="cart-item">
                <div>
                    <h4>${products[index].name}</h4>
                    <p>Rs.${products[index].price}</p>
                </div>

                <div class="quantity">
                    <button onclick="btnDecrease(${index})">-</button>
                    <span id="lblCount${index}">1</span>
                    <button onclick="btnIncrease(${index})">+</button>
                </div>
            </div>
        `
    }

    calculateTotal();
}

function btnIncrease(index) {
    let qty = document.getElementById("lblCount" + index);

    if (Number(qty.innerHTML) < products[index].qty) {
        qty.innerHTML = Number(qty.innerHTML) + 1;
    }

    calculateTotal();
}

function btnDecrease(index) {
    let qty = document.getElementById("lblCount" + index);

    if (Number(qty.innerHTML) > 1) {
        qty.innerHTML = Number(qty.innerHTML) - 1;
    } else {
        return;
    }

    calculateTotal()
}

function calculateTotal() {
    let total = 0;
    products.forEach((element, index) => {
        let countElement = document.getElementById("lblCount" + index);

        if (countElement != null) {
            let count = Number(countElement.innerHTML);
            total += element.price * count;
        }
    })

    document.getElementById("lblsubTotalaPrice").innerHTML = "Rs. " + total.toFixed(2);
    document.getElementById("lblTotalaPrice").innerHTML = "Rs. " + total.toFixed(2);

    return total
}
// console.log(products);


function btnBuy() {
    let total = calculateTotal();
    for (const product of products) {
        let index = products.indexOf(product);
        let countElement = document.getElementById("lblCount" + index);
        if (countElement != null) {
            product.qty -= Number(countElement.innerHTML);
        }
    }
    // console.log(products);

    localStorage.setItem("products", JSON.stringify(products));

    let sub = document.getElementById("lblsubTotalaPrice").innerHTML;
    let totalP = document.getElementById("lblTotalaPrice").innerHTML;

    let orderID = "#001";
    let now = new Date();

    document.getElementById("billContent").innerHTML = `
        <div class="receipt">
            <h3 class="center">Party Time Party Favors</h3>
            <p class="center">No:12 Gall Road, Panadura</p>
            <p class="center">Tel:0123456789</p>
            <hr>
            <p>Order: ${orderID}</p>
            <p>Date: ${now.toLocaleDateString()}</p>
            <hr>
            <p>Subtotal: ${sub}</p>
            <p>Discount: Rs. 0.00</p>
            <hr>
            <p>Total: ${totalP}</p>
            <hr>
            <p class="center">Thank You!</p>

            <button onclick="window.print()">Print</button>
            <button onclick="document.getElementById('billPopup').style.display='none'">Close</button>
        </div>
    `

    document.getElementById("billPopup").style.display = "flex";
}

function btnLogin() {
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if (username === "admin" && password === "admin00") {
        window.location.assign("homePage.html");
    } else {
        alert("Username or password is invalid");
    }
}

function btnAddProductList() {
    document.getElementById("productAddForm").innerHTML = `
   <div class="login-box">
        <form>
            <div class="input-group">
                <label for="username">product</label>
                <input type="text" id="lblProduct" placeholder="Enter Product emoji">
            </div>
            <div class="input-group">
                <label for="username">Product-Name</label>
                <input type="text" id="lblProductName" placeholder="Enter your Product name">
            </div>
            <div class="input-group">
                <label for="username">Product-Price</label>
                <input type="text" id="lblProductPrice" placeholder="Enter your Product price">
            </div>
            <div class="input-group">
                <label for="username">Product-QTY</label>
                <input type="text" id="lblProductQty" placeholder="Enter your Product qty">
            </div>

            <button type="button" class="btn-login" onclick="btnAddProduct()">Add Product</button>
        </form>
    </div>
    `
    document.getElementById("productAddForm").style.display = "block";
}


function btnViewProductList() {
    let listOfProducts = localStorage.getItem("products");
    let products = JSON.parse(listOfProducts);
    document.getElementById("newProducts").innerHTML = "";
    for (let productList of products) {
        document.getElementById("newProducts").innerHTML
            += `
            <div class="product-card">
                <div class="product-img">${productList.imoji}</div>
                <h4 class="product-name">${productList.name}</h4>
                <p class="product-price">Rs.${productList.price}.00</p>
                <h5 class="product-name">qty:${productList.qty}</h5>
                <button class="add-cart-btn" onclick="btnEdit(0)">
                    Edit
                </button>
            </div>
        `
    }
}

function btnAddProduct() {
    let emoji = document.getElementById("lblProduct").value
    let pName = document.getElementById("lblProductName").value
    let pPrice = document.getElementById("lblProductPrice").value
    let pQty = document.getElementById("lblProductQty").value

    document.getElementById("newProducts").innerHTML += `
        <div class="product-card">
            <div class="product-img">${emoji}</div>
            <h4 class="product-name">${pName}</h4>
            <p class="product-price">Rs.${pPrice}</p>
            <h5 class="product-name">qty: ${pQty}</h5>
            <button class="add-cart-btn" onclick="btnEdit()">
                Edit
            </button>
        </div>
    `
    products.push(
        {
            name: pName,
            price: pPrice,
            qty: pQty
        });

    localStorage.setItem("products", JSON.stringify(products));

    document.getElementById("productAddForm").style.display = "none";
}

function displayNewProducts() {
    let savedProducts = [localStorage.getItem("products")]
    savedProducts.forEach((product) => {
        document.getElementById("lblProductsDisplay").innerHTML += `
            <div class="product-card">
                <div class="product-img">${product.emoji}</div>
                <h4 class="product-name">${product.name}</h4>
                <p class="product-price">Rs.${product.price}</p>
                <button class="add-cart-btn" onclick="btnAddToCart()">
                    Add to Cart
                </button>
            </div>
        `
    });
}

function btnEdit(index) {

    let product = products[index];

    document.getElementById("productForm").innerHTML = `
        <div class="login-box">
            <form>
                <div class="input-group">
                    <label for="username">Product-Name</label>
                    <input type="text" id="lblNewProductName" placeholder="Enter your Product name" value="${product.name}">
                </div>
                <div class="input-group">
                    <label for="username">Product-Price</label>
                    <input type="text" id="lblNewProductPrice" placeholder="Enter your Product price" value="${product.price}">
                </div>
                <div class="input-group">
                    <label for="username">Product-QTY</label>
                    <input type="text" id="lblNewProductQty" placeholder="Enter your Product qty" value="${product.qty}">
                </div>

                <button type="button" class="btn-login" onclick="btnSave()">Save</button>
            </form>
        </div>
    `
    document.getElementById("productForm").style.display = "block"
}

function btnSave(index) {

    let newProductName = document.getElementById("lblNewProductName").value;
    let newProductPrice = document.getElementById("lblNewProductPrice").value;
    let newProductQty = document.getElementById("lblNewProductQty").value;

    products.push({
        name: newProductName,
        price: newProductPrice,
        qty: newProductQty
    });
    localStorage.setItem("products", JSON.stringify(products))

    document.getElementById("lblNewProductName").value = "";
    document.getElementById("lblNewProductPrice").value = "";
    document.getElementById("lblNewProductQty").value = "";

    document.getElementById("productForm").style.display = "none"

}


