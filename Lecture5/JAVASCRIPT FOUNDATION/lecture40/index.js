const btn = document.querySelector("#reveal-gift");
const gift = document.querySelector("#gift");

function revealGift(event) {
    gift.classList.remove("hidden");
    console.log("Event type:", event.type);
    console.log("Target:", event.target);
    console.log("Current target:", event.currentTarget);
}

btn?.addEventListener("click", revealGift);
btn?.addEventListener("click", (event) => {
    console.log(event);
    console.log("Key:", event.key);
    console.log("X:", event.clientX);
    console.log("Y:", event.clientY);
});

let counter = 0;
function fun1(event) {
    console.log(event);
    counter++;
    console.log(counter);
}

btn?.addEventListener("click", fun1, { once: true });

let outer = document.querySelector("#outer");
let inner = document.querySelector("#inner");
let  button = document.querySelector("#btn2");
// body.addEventListener('click',(e) => {
//     console.log("body")
// })
button?.addEventListener("click", (e) => {
    e.stopPropagation();
    console.log("Button clicked");
    console.log("Target:", e.target);
});
inner?.addEventListener("click", (e) => {
    console.log("Inner clicked");
});
outer?.addEventListener("click", (e) => {
    console.log("Outer clicked");
});


let products = [
      {
        name:"Iphone 20",
        price: 67759,
        imgUrl: "https://m.media-amazon.com/images/I/61NBcHAmCpL._AC_UY327_FMwebp_QL65_.jpg"
      },
      {
        name:"Vivo 28",
        price: 67568,
        imgUrl: "https://m.media-amazon.com/images/I/61UCtwkgV7L._AC_UY327_FMwebp_QL65_.jpg"
      },
      {
        name:"Poco 19",
        price: 677656,
        imgUrl: "https://m.media-amazon.com/images/I/71JGCn1z1TL._AC_UY327_FMwebp_QL65_.jpg"

      },
      {
        name:"LAVA 22",
        price: 6756755,
        imgUrl:"https://m.media-amazon.com/images/I/616-Eh2FbPL._AC_UY327_FMwebp_QL65_.jpg"
      },
      {
        name:"Samsung 26",
        price: 6756675,
        imgUrl: "https://m.media-amazon.com/images/I/71PvCbPVCEL._AC_UY327_FMwebp_QL65_.jpg"
      },
];
const productList = document.querySelector("#product_list");

if (productList) {
    products.forEach((product) => {
        const card = document.createElement("div");
        card.classList.add("singleProduct");

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Remove product";
        deleteButton.addEventListener("click", () => {
            card.remove();
        });

        card.innerHTML = `<div>
            <img src="${product.imgUrl}" alt="${product.name}">
            </div>
            <div class="productDetail">
            <p>${product.name}</p>
            <p>${product.price.toLocaleString()}</p>
            </div>`;
        card.append(deleteButton);
        productList.append(card);
    });
}

productList.addEventListener("click",(e)=>{
    e.stopPropagation();
        console.log(e.parentElement);
            console.log(e.target.tagName);
            if(e.target.tagName == "Button"){
                e.targer.parentElement.remove()
            }
if(e.target.textContent === "Remove product"){
    e.target.parentElement.remove()
}

    console.log(e.target);
    // console.log(dlt)
 })