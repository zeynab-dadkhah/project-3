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






let fetchData = async () => {
    let res = await fetch("http://localhost:3000/categories");
    let data = await res.json();
    let categories = document.querySelector(".Categories ul");

    data.forEach((elem) => {

        categories.innerHTML += `
            <li class="flex h-6 shrink-0 items-center px-5 first:pl-0 last:pr-0 not-first:border-l not-first:border-(--sep) xl:px-12">
                <a href="${elem.href}" class="flex items-center gap-2 hover:text-(--barhv)">
                    <i class="${elem.icon} text-xl"></i>
                    ${elem.title}
                </a>
            </li>
        `;

    });

};

fetchData();




// فیلتر ها
let appleBox = document.querySelector(".appleBox")
let samsungBox = document.querySelector(".samsungBox")
let xiaomiBox = document.querySelector(".xiaomiBox")

let filterCards = () => {

    let appleCards = document.querySelectorAll(".cards .apple")
    let samsungCards = document.querySelectorAll(".cards .samsung")
    let xiaomiCards = document.querySelectorAll(".cards .xiaomi")

    let all = !appleBox.checked && !samsungBox.checked && !xiaomiBox.checked

    appleCards.forEach((card) => {
        if (appleBox.checked || all) {
            card.classList.remove("hide")
        } else {
            card.classList.add("hide")
        }
    })

    samsungCards.forEach((card) => {
        if (samsungBox.checked || all) {
            card.classList.remove("hide")
        } else {
            card.classList.add("hide")
        }
    })

    xiaomiCards.forEach((card) => {
        if (xiaomiBox.checked || all) {
            card.classList.remove("hide")
        } else {
            card.classList.add("hide")
        }
    })
}

appleBox.addEventListener("change", filterCards)
samsungBox.addEventListener("change", filterCards)
xiaomiBox.addEventListener("change", filterCards)

// دریافت کارد هامون
let fetchProducts = async () => {
    let res = await fetch("http://localhost:3000/products")
    let data = await res.json()

    let cards = document.querySelector(".cards")

    data.forEach((elem) => {
        cards.innerHTML += `
            <div class="card ${elem.brand} relative w-full bg-(--card) pb-7 shadow-none [&.hide]:hidden">
                <label class="like absolute top-7 right-3.5 cursor-pointer text-2xl md:right-6 md:text-xl">
                    <input type="checkbox" class="peer hidden">
                    <i class="bi bi-heart text-(--sub) peer-checked:hidden"></i>
                    <i class="bi bi-heart-fill hidden text-red-500 peer-checked:block"></i>
                </label>

                <figure class="mx-auto mt-16 mb-5 h-26 w-26 md:h-40 md:w-40">
                    <img src="${elem.image}" alt="${elem.title}" class="pic h-full w-full object-contain">
                </figure>

                <div class="card-body items-center gap-0 p-0">
                    <h2 class="name line-clamp-2 h-12 w-full px-3.5 text-center text-base leading-6 text-(--tx) xl:px-0">
                        ${elem.title}
                    </h2>

                    <p class="price mt-3 h-8 text-2xl font-medium text-(--tx)">
                        ${elem.price}
                    </p>

                    <div class="card-actions mt-[19px] w-full justify-center">
                        <button class="btn buy h-12 w-[85%] rounded-lg border-0 bg-(--buy) text-sm font-medium text-white shadow-none md:w-45.75">
                            Buy Now
                        </button>
                    </div>
                </div>
            </div>
        `;
    });

    filterCards()
}

fetchProducts()