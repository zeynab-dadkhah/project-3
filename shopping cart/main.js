let body = document.querySelector("body")

let defBtn = document.querySelector(".defBtn")
let blueBtn = document.querySelector(".blueBtn")
let greenBtn = document.querySelector(".greenBtn")

defBtn.addEventListener("click", function () {
    body.classList.remove("blue")
    body.classList.remove("green")
})

blueBtn.addEventListener("click", function () {
    body.classList.add("blue")
    body.classList.remove("green")
})

greenBtn.addEventListener("click", function () {
    body.classList.add("green")
    body.classList.remove("blue")
})

// سبد خرید 
let cart = JSON.parse(localStorage.getItem("cart")) || {}

if (Array.isArray(cart)) {
    let fixed = {}
    cart.forEach((name) => { fixed[name] = 1 })
    cart = fixed
}

let prices = { iphone: 1399, airpods: 549, watch: 399 }
let tax = 50
let shipping = 29
let maxCount = 5

let rows = {
    iphone: document.querySelector(".cartList .iphone"),
    airpods: document.querySelector(".cartList .airpods"),
    watch: document.querySelector(".cartList .watch"),
}

let empty = document.querySelector(".empty")
let subtotalBox = document.querySelector(".subtotal")
let taxBox = document.querySelector(".tax")
let shipBox = document.querySelector(".ship")
let totalBox = document.querySelector(".total")

let saveCart = () => {
    localStorage.setItem("cart", JSON.stringify(cart))
}

let showCart = () => {
    let subtotal = 0
    let names = Object.keys(prices)

    for (let name of names) {
        let row = rows[name]

        if (cart[name] > 0) {
            row.classList.remove("hide")
            row.querySelector(".num").innerHTML = cart[name]
            row.querySelector(".price").innerHTML = "$" + prices[name] * cart[name]
            subtotal += prices[name] * cart[name]
        } else {
            row.classList.add("hide")
        }
    }

    // اگه سبد خالیه پیام خالی بودن رو نشون بده
    if (subtotal > 0) {
        empty.classList.add("hide")
        subtotalBox.innerHTML = "$" + subtotal
        taxBox.innerHTML = "$" + tax
        shipBox.innerHTML = "$" + shipping
        totalBox.innerHTML = "$" + (subtotal + tax + shipping)
    } else {
        empty.classList.remove("hide")
        subtotalBox.innerHTML = "$0"
        taxBox.innerHTML = "$0"
        shipBox.innerHTML = "$0"
        totalBox.innerHTML = "$0"
    }
}

showCart()


for (let name in rows) {
    let row = rows[name]

    // دکمه +
    row.querySelector(".plus").addEventListener("click", function () {
        if (cart[name] < maxCount) {
            cart[name]++
            saveCart()
            showCart()
        } else {
            alert("ظرفیت تکمیل است")
        }
    })

    // دکمه - 
    row.querySelector(".minus").addEventListener("click", function () {
        cart[name]--

        if (cart[name] <= 0) {
            delete cart[name]
        }

        saveCart()
        showCart()
    })

    // دکمه ضربدر
    row.querySelector(".del").addEventListener("click", function () {
        delete cart[name]
        saveCart()
        showCart()
    })
}


let reloadCart = () => {
    cart = JSON.parse(localStorage.getItem("cart")) || {}
    showCart()
}

window.addEventListener("storage", reloadCart)
window.addEventListener("pageshow", reloadCart)
