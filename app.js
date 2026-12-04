
let products = JSON.parse(localStorage.getItem("products"));


products = [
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


if (!localStorage.getItem("orders")) {
    localStorage.setItem("orders", JSON.stringify([]));
}

let savedProducts = JSON.parse(localStorage.getItem("products"));


function getNextOrderId() {
    let orders = JSON.parse(localStorage.getItem("orders")) || [];
    if (orders.length === 0) {
        return 1;
    }
    let maxID = Math.max(...orders.map(order => Number(order.id) || 0));
    return maxID + 1;
}

function btnAddToCart(index) {
    let qty = document.getElementById("lblCount" + index);

    if (products[index].qty <= 0) {
        alert("Product is out of stock");
        return;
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
    let hasItems = false;

    for (let index = 0; index < products.length; index++) {
        let countElement = document.getElementById("lblCount" + index);

        if (countElement != null && Number(countElement.innerHTML) > 0) {
            hasItems = true;
            break;
        }
    }

    if (!hasItems) {
        alert("Cart is empty");
        return;
    }

    let orderItems = [];

    for (let index = 0; index < products.length; index++) {
        let countElement = document.getElementById("lblCount" + index);

        if (countElement != null) {
            let count = Number(countElement.innerHTML);

            if (count > 0) {
                orderItems.push({
                    name: products[index].name,
                    price: products[index].price,
                    qty: count,
                    imoji: products[index].imoji
                });
                products[index].qty -= count;
            }
        }
    }

    localStorage.setItem("products", JSON.stringify(products));

    let sub = document.getElementById("lblsubTotalaPrice").innerHTML;
    let totalP = document.getElementById("lblTotalaPrice").innerHTML;

    let orderID = getNextOrderId();
    let now = new Date();

    let orders = JSON.parse(localStorage.getItem("orders")) || [];

    let newOrder = {
        id: orderID,
        date: now.toLocaleDateString() + " " + now.toLocaleTimeString(),
        items: orderItems,
        subtotal: sub,
        total: totalP,
        status: "Completed"
    };

    orders.push(newOrder);

    localStorage.setItem("orders", JSON.stringify(orders));

    document.getElementById("billContent").innerHTML = `
        <div class="receipt">
            <h3 class="center">Party Time Party Favors</h3>
            <p class="center">No:12 Gall Road, Panadura</p>
            <p class="center">Tel:0123456789</p>
            <hr>
            <p>Order: #${String(orderID).padStart(3, "0")}</p>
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
    let listOfProducts = JSON.parse(localStorage.getItem("products")) || [];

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
        `
    });
}

function btnAddProduct() {
    let emoji = document.getElementById("lblProduct").value.trim();
    let pName = document.getElementById("lblProductName").value.trim();
    let pPrice = Number(document.getElementById("lblProductPrice").value);
    let pQty = Number(document.getElementById("lblProductQty").value);

    if (emoji === "" || pName === "" || document.getElementById("lblProductPrice").value === "" || document.getElementById("lblProductQty").value === "" || !Number.isFinite(pPrice) || !Number.isFinite(pQty) || pPrice <= 0 || pQty < 0) {
        alert("Please enter valid product details");
        return;
    }

    products.push({
        imoji: emoji,
        name: pName,
        price: pPrice,
        qty: pQty
    });
    localStorage.setItem("products", JSON.stringify(products));
    btnViewProductList();
    document.getElementById("productAddForm").style.display = "none";
}

function displayNewProducts() {
    products = JSON.parse(localStorage.getItem("products")) || [];

    document.getElementById("lblProductsDisplay").innerHTML = "";

    products.forEach((product, index) => {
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
    document.getElementById("productForm").style.display = "block";
}

function btnSave(index) {
    let newProductName = document.getElementById("lblNewProductName").value.trim();
    let newProductPrice = Number(document.getElementById("lblNewProductPrice").value);
    let newProductQty = Number(document.getElementById("lblNewProductQty").value);

    if (newProductName === "" || document.getElementById("lblNewProductPrice").value === "" || document.getElementById("lblNewProductQty").value === "" || !Number.isFinite(newProductPrice) || !Number.isFinite(newProductQty) || newProductPrice <= 0 || newProductQty < 0) {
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
    localStorage.clear();

    products = [];

    document.getElementById("newProducts").innerHTML = "";
    document.getElementById("lblProductsDisplay").innerHTML = "";
    document.getElementById("ordersList").innerHTML = "";

    console.log("System deleted");
    alert("system deleted");
}

function btnViewOrderList() {
    let orders = JSON.parse(localStorage.getItem("orders")) || [];

    document.getElementById("ordersList").innerHTML = "";

    if (orders.length === 0) {
        document.getElementById("ordersList").innerHTML = "<p>No orders found.</p>";
        return;
    }

    for (let i = orders.length - 1; i >= 0; i--) {
        let order = orders[i];
        let itemCount = 0;

        if (order.items) {
            order.items.forEach(item => {
                itemCount += item.qty;
            });
        }

        document.getElementById("ordersList").innerHTML += `
            <div class="order-item">
                <div class="order-header">
                    <h3>Order - #${String(order.id).padStart(3, "0")}</h3>
                    <span class="order-status">${order.status || "Completed"}</span>
                </div>
                <div class="order-details">
                    <p><span>Date:</span> ${order.date}</p>
                    <p><span>Items:</span> ${itemCount}</p>
                    <p><span>Total:</span> ${order.total}</p>
                </div>
                <div>
                    <button class="btn-view" onclick="btnViewBillInfo(${i})">View</button>
                </div>
            </div>
        `;
    }
}

function btnViewBillInfo(index) {
    let orders = JSON.parse(localStorage.getItem("orders")) || [];

    if (index < 0 || index >= orders.length) {
        alert("Order not found");
        return;
    }

    let order = orders[index];

    let itemsHtml = "";

    if (order.items && order.items.length > 0) {
        order.items.forEach(item => {
            itemsHtml += `<p>${item.imoji || ""} ${item.name} x${item.qty} - Rs.${(item.price * item.qty).toFixed(2)}</p>`;
        });
    }
    document.getElementById("lblViewOrderRecipt").innerHTML = `
        <div class="receipt">
            <h3 class="center">Party Time Party Favors</h3>
            <p class="center">No:12 Gall Road, Panadura</p>
            <p class="center">Tel:0123456789</p>
            <hr>
            <p>Order: #${String(order.id).padStart(3, "0")}</p>
            <p>Date: ${order.date}</p>
            <hr>
            ${itemsHtml}
            <hr>
            <p>Subtotal: ${order.subtotal}</p>
            <p>Discount: Rs. 0.00</p>
            <hr>
            <p>Total: ${order.total}</p>
            <hr>
            <p class="center">Thank You!</p>
            <button onclick="window.print()">Print</button>
            <button onclick="btnCloseOrder()">Close</button>
            <button onclick="btnDeleteOrder(${index})">Delete</button>
        </div>
    `
    document.getElementById("lblViewOrderRecipt").style.display = "block";
}

function btnCloseOrder() {
    document.getElementById("lblViewOrderRecipt").style.display = "none";
}

function btnDeleteOrder(index) {
    let orders = JSON.parse(localStorage.getItem("orders")) || [];

    if (index < 0 || index >= orders.length) {
        alert("Order not found");
        return;
    }

    if (confirm("Are you sure you want to delete this order?")) {
        orders.splice(index, 1);

        localStorage.setItem("orders", JSON.stringify(orders));
        document.getElementById("lblViewOrderRecipt").style.display = "none";
        btnViewOrderList();
        alert("Order deleted successfully");
    }
}

function loadReports() {
    let orders = JSON.parse(localStorage.getItem("orders")) || [];
    let products = JSON.parse(localStorage.getItem("products")) || [];

    let totalSales = 0;
    let totalOrders = orders.length;
    let totalItems = 0;

    orders.forEach(order => {
        totalSales += Number(String(order.total).replace("Rs. ", "")) || 0;

        if (order.items) {
            order.items.forEach(item => {
                totalItems += Number(item.qty);
            });
        }
    });

    document.getElementById("reportSummary").innerHTML = `
        <div class="product-card">
            <h3>Total Sales</h3>
            <h2>Rs. ${totalSales.toFixed(2)}</h2>
        </div>
        <div class="product-card">
            <h3>Total Orders</h3>
            <h2>${totalOrders}</h2>
        </div>
        <div class="product-card">
            <h3>Total Items Sold</h3>
            <h2>${totalItems}</h2>
        </div>
        <div class="product-card">
            <h3>Total Products</h3>
            <h2>${products.length}</h2>
        </div>
    `
    let recentOrders = orders.slice(-5).reverse();
    document.getElementById("recentOrdersList").innerHTML = "";

    if (recentOrders.length === 0) {
        document.getElementById("recentOrdersList").innerHTML = "<p>No orders found.</p>";
        return;
    }
    recentOrders.forEach(order => {
        document.getElementById("recentOrdersList").innerHTML += `
            <div class="order-item">
                <div class="order-header">
                    <h3>Order - #${String(order.id).padStart(3, "0")}</h3>
                    <span class="order-status">${order.status || "Completed"}</span>
                </div>
                <div class="order-details">
                    <p><span>Date:</span> ${order.date}</p>
                    <p><span>Total:</span> ${order.total}</p>
                </div>
            </div>
        `
    });
}

function logout() {
    window.location.assign("index.html");
}

function btnDelete() {
    localStorage.clear()
    alert("Database Cleared")
}
