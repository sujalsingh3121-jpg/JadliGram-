// let h1 = document.getElementById("h1")
// console.log(h1);
// console.log(h1);
// console.log("h1");

// let h1 = document.querySelectorAll("#h1")
// console.log(h1);

let p = document.querySelector("#desc");
// p.textContent = "<h2>Hello baacho kaise ho</h2>";
// p.innerHTML = "<h2>Hello Dosto Kaise HOOO AAp</h2>";
// console.log(p.textContent);
// console.log(p.innerHTML);
p.classList.add("random");

// let btn = document.querySelector("#btn");
// btn.setAttribute("disabled", "true");
// btn.textContent = "Remove";

// let res = btn.getAttribute("disabled");
// console.log(res);

// p.classList.remove("toggle")
// console.log(p.classList.contains("random"));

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

products.forEach((product) => {
    const card = document.createElement("div");
    card.classList.add("singleProduct");

    // const card = document.createElement("div");
    // const imageContainer = document.createElement("div");
    // const image = document.createElement("img");
    // const details = document.createElement("div");
    // const name = document.createElement("p");
    // const price = document.createElement("p");

    // card.classList.add("singleProduct");
    // imageContainer.classList.add("productImage");
    // details.classList.add("productDetail");

    // image.src = product.imgUrl;
    // image.alt = product.name;
    // name.textContent = product.name;
    // price.textContent = product.price.toLocaleString();

    // imageContainer.append(image);
    // details.append(name, price);
    // card.append(imageContainer, details);
    // productList.append(card);

    card.innerHTML = `<div>
    <img src="${product.imgUrl}" alt="${product.name}">
    </div>
    <div class="productDetail">
    <p>${product.name}</p>
    <p>${product.price.toLocaleString()}</p>
    </div>`;
    productList.append(card);


});

let h2 = document.querySelector("h2")
body.removeChild(h2) //you have to make changes in parent
h2.remove() // directly on the element you wnat to remove

let clone = productDetail.cloneNode(true);
// body.append(clone)
console.log(productList)


// productList.insertBefore(h2,items[2])
items[2].after(h2)