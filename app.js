let products = [
    {
        name: "Balloons",
        price: 850, qty: 10
    },
    {
        name: "Banners",
        price: 1200, qty: 10
    },
    {
        name: "Candles",
        price: 250, qty: 10
    },
    {
        name: "Gift Box",
        price: 950, qty: 10
    },
    {
        name: "Party Hats",
        price: 300, qty: 10
    }
]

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
        `;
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
    })

    document.getElementById("lblsubTotalaPrice").innerHTML =  "Rs. " + total.toFixed(2);
    document.getElementById("lblTotalaPrice").innerHTML = "Rs. " + total.toFixed(2);

    return total;
}

function btnBuy() {
    let total = calculateTotal();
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
    `;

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

function btnAddProduct() {
    let emoji = document.getElementById("lblProduct").value;
    let pName = document.getElementById("lblProductName").value;
    let pPrice = Number(document.getElementById("lblProductPrice").value);
    let pQty = Number(document.getElementById("lblProductQty").value);

    let index = products.length;

    products.push({
        name: pName,
        price: pPrice,
        qty: pQty
    })

    localStorage.setItem(products)

    document.getElementById("newProducts").innerHTML += `
        <div class="product-card">
            <div class="product-img">${emoji}</div>
            <h4 class="product-name">${pName}</h4>
            <p class="product-price">Rs.${pPrice}</p>
            <h5 class="product-name">qty: ${pQty}</h5>
            <button class="add-cart-btn" onclick="btnEdit(${index})">
                Edit
            </button>
        </div>
    `

    document.getElementById("lblProductsDisplay").innerHTML += `
        <div class="product-card">
            <div class="product-img">${emoji}</div>
            <h4 class="product-name">${pName}</h4>
            <p class="product-price">Rs.${pPrice}</p>
            <button class="add-cart-btn" onclick="btnAddToCart(${index})">
                Add to Cart
            </button>
        </div>
    `

}
