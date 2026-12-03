
const products = [
    {
        imoji: "🎈",
        name: "Balloons",
        price: 850,
        qty: 10
    },
    {
        imoji: "🎊",
        name: "Banners",
        price: 1200,
        qty: 10
    },
    {
        imoji: "🕯️",
        name: "Candles",
        price: 250,
        qty: 10
    },
    {
        imoji: "🎁",
        name: "Gift Box",
        price: 950,
        qty: 10
    },
    {
        imoji: "🥳",
        name: "Party Hats",
        price: 300,
        qty: 10
    }
];


localStorage.setItem("products", JSON.stringify(products));

let savedProducts = JSON.parse(localStorage.getItem("products"));


function btnAddToCart(index) {
    let qty = document.getElementById("lblCount" + index);
    if (products[index].qty <= 0) {
        alert("Product is out of stock");
        return;
    }
    if (qty != null) {
        if (Number(qty.innerHTML) < products[index].qty) {
            qty.innerHTML = Number(qty.innerHTML) + 1;
        } else {
            alert("Maximum quantity reached");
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
        `;
    }
    calculateTotal();
}

function btnIncrease(index) {
    let qty = document.getElementById("lblCount" + index);
    if (Number(qty.innerHTML) < products[index].qty) {
        qty.innerHTML = Number(qty.innerHTML) + 1;
    } else {
        alert("Maximum quantity reached");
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
    calculateTotal();
}

function calculateTotal() {
    let total = 0;
    products.forEach((element, index) => {
        let countElement = document.getElementById("lblCount" + index);
        if (countElement != null) {
            let count = Number(countElement.innerHTML);
            total += element.price * count;
        }
    });
    document.getElementById("lblsubTotalaPrice").innerHTML = "Rs. " + total.toFixed(2);
    document.getElementById("lblTotalaPrice").innerHTML = "Rs. " + total.toFixed(2);

    return total;
}

function btnBuy() {
    let total = calculateTotal();

    for (let index = 0; index < products.length; index++) {
        let countElement = document.getElementById("lblCount" + index);

        if (countElement != null) {
            let count = Number(countElement.innerHTML);
            if (count > products[index].qty) {
                alert("Not enough stock available");
                return;
            }
        }
    }

    for (let index = 0; index < products.length; index++) {
        let countElement = document.getElementById("lblCount" + index);
        if (countElement != null) {
            products[index].qty -= Number(countElement.innerHTML);
        }
    }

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
    document.getElementById("lblCurrentOrder").innerHTML = "";
    calculateTotal();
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
                    <label for="lblProduct">Product</label>
                    <input type="text" id="lblProduct" placeholder="Enter Product emoji">
                </div>
                <div class="input-group">
                    <label for="lblProductName">Product-Name</label>
                    <input type="text" id="lblProductName" placeholder="Enter your Product name">
                </div>
                <div class="input-group">
                    <label for="lblProductPrice">Product-Price</label>
                    <input type="number" id="lblProductPrice" placeholder="Enter your Product price">
                </div>
                <div class="input-group">
                    <label for="lblProductQty">Product-QTY</label>
                    <input type="number" id="lblProductQty" placeholder="Enter your Product qty">
                </div>
                <button type="button" class="btn-login" onclick="btnAddProduct()">Add Product</button>
            </form>
        </div>
    `
    document.getElementById("productAddForm").style.display = "block";
}


function btnViewProductList() {
    let listOfProducts = JSON.parse(localStorage.getItem("products"));
    products.splice(0, products.length, ...listOfProducts);
    document.getElementById("newProducts").innerHTML = "";
    products.forEach((productList, index) => {
        document.getElementById("newProducts").innerHTML += `
            <div class="product-card">
                <div class="product-img">${productList.imoji}</div>
                <h4 class="product-name">${productList.name}</h4>
                <p class="product-price">Rs.${productList.price}.00</p>
                <h5 class="product-name">qty: ${productList.qty}</h5>
                <button class="add-cart-btn" onclick="btnEdit(${index})">
                    Edit
                </button>
            </div>
        `;
    });
}

function btnAddProduct() {
    let emoji = document.getElementById("lblProduct").value;
    let pName = document.getElementById("lblProductName").value;
    let pPrice = Number(document.getElementById("lblProductPrice").value);
    let pQty = Number(document.getElementById("lblProductQty").value);

    if (emoji === "" || pName === "") {
        alert("Please enter valid product details");
        return;
    }

    products.push({
        imoji: emoji,
        name: pName,
        price: pPrice,
        qty: pQty
    });
    localStorage.setItem("products", JSON.stringify(products))

    btnViewProductList();
    document.getElementById("productAddForm").style.display = "none"
}

function displayNewProducts() {
    let savedProducts = JSON.parse(localStorage.getItem("products"))
    document.getElementById("lblProductsDisplay").innerHTML = ""
    savedProducts.forEach((product, index) => {
        document.getElementById("lblProductsDisplay").innerHTML += `
            <div class="product-card">
                <div class="product-img">${product.imoji}</div>
                <h4 class="product-name">${product.name}</h4>
                <p class="product-price">Rs.${product.price}</p>
                <h5 class="product-name">qty: ${product.qty}</h5>
                <button class="add-cart-btn" onclick="btnAddToCart(${index})">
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
                    <label for="lblNewProductName">Product-Name</label>
                    <input type="text" id="lblNewProductName" placeholder="Enter your Product name" value="${product.name}">
                </div>
                <div class="input-group">
                    <label for="lblNewProductPrice">Product-Price</label>
                    <input type="number" id="lblNewProductPrice" placeholder="Enter your Product price" value="${product.price}">
                </div>
                <div class="input-group">
                    <label for="lblNewProductQty">Product-QTY</label>
                    <input type="number" id="lblNewProductQty" placeholder="Enter your Product qty" value="${product.qty}">
                </div>
                <button type="button" class="btn-login" onclick="btnSave(${index})">
                    Save
                </button>
            </form>
        </div>
    `
    document.getElementById("productForm").style.display = "block"
}

function btnSave(index) {
    let newProductName = document.getElementById("lblNewProductName").value;
    let newProductPrice = Number(document.getElementById("lblNewProductPrice").value);
    let newProductQty = Number(document.getElementById("lblNewProductQty").value);

    if (newProductName === "" || newProductPrice <= 0 || newProductQty < 0) {
        alert("Please enter valid product details");
        return;
    }
    products[index].name = newProductName;
    products[index].price = newProductPrice;
    products[index].qty = newProductQty;

    localStorage.setItem("products", JSON.stringify(products));

    document.getElementById("lblNewProductName").value = "";
    document.getElementById("lblNewProductPrice").value = "";
    document.getElementById("lblNewProductQty").value = "";

    document.getElementById("productForm").style.display = "none";

    btnViewProductList();
}

function btnDelete() {
    localStorage.clear()
    console.log("System deleted");

}

function btnViewOrderList() {
    let savedProducts = JSON.parse(localStorage.getItem("products"))
    let orderID = 0
    orderID++

    let total = 0;

    for (let product of savedProducts) {
        total += Number(product.price);
    }

    document.getElementById("ordersList").innerHTML += `
        <div class="order-item">
            <div class="order-header">
                <h3>Order - ${orderID}</h3>
                <span class="order-status">Completed</span>
            </div>
            <div class="order-details">
                <p><span>Items:</span>${savedProducts.length}</p>
                <p><span>Total:</span> ${total.toFixed(2)}</p>
            </div>
            <div>
                <button class="btn-view" onclick="btnViewBillInfo()">View</button>
            </div>
        </div>
    `
    
}

function btnViewBillInfo() {
    // console.log("hi");
    let num = "test"
    document.getElementById("lblViewOrderRecipt").innerHTML = `
        <div class="receipt">
            <h3 class="center">Party Time Party Favors</h3>
            <p class="center">No:12 Gall Road, Panadura</p>
            <p class="center">Tel:0123456789</p>
            <hr>
            <p>Order: ${num}</p>
            <p>Date: ${num}</p>
            <hr>
            <p>Subtotal: ${num}</p>
            <p>Discount: Rs. 0.00</p>
            <hr>
            <p>Total: ${num}</p>
            <hr>
            <p class="center">Thank You!</p>
            <button onclick="window.print()">Print</button>
            <button onclick="btnCloseOrder()">Close</button>
        </div>
    `
    document.getElementById("lblViewOrderRecipt").style.display = "block";
}

function btnCloseOrder() {

    document.getElementById("lblViewOrderRecipt").style.display = "none";
}
