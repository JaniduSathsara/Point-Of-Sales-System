const products = [
    {
        name: "Balloons",
        price: 850
    },
    {
        name: "Banners",
        price: 1200
    },
    {
        name: "Candles",
        price: 250
    },
    {
        name: "Gift Box",
        price: 950
    },
    {
        name: "Party Hats",
        price: 300
    }
]

function btnAddToCart(index) {
    let qty = document.getElementById("lblCount" + index);
    if (qty != null) {
        qty.innerHTML = Number(qty.innerHTML) + 1;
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
}

function btnIncrease(index) {
    let qty = document.getElementById("lblCount" + index);
    qty.innerHTML = Number(qty.innerHTML) + 1;
}


function btnDecrease(index) {
    let qty = document.getElementById("lblCount" + index);
    if (Number(qty.innerHTML) > 1) {
        qty.innerHTML = Number(qty.innerHTML) - 1;
    }
}