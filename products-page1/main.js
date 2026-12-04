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


// فیلتر برند: چک‌باکس هر برند کارت‌های همون برند رو نشون یا مخفی می‌کنه
let appleBox = document.querySelector(".appleBox")
let samsungBox = document.querySelector(".samsungBox")
let xiaomiBox = document.querySelector(".xiaomiBox")

let appleCards = document.querySelectorAll(".cards .apple")
let samsungCards = document.querySelectorAll(".cards .samsung")
let xiaomiCards = document.querySelectorAll(".cards .xiaomi")

let filterCards = () => {

    // اگه هیچ برندی تیک نخورده بود، همه کارت‌ها نشون داده بشن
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
