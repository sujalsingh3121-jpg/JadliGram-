let product1 = ["iphone", 8767]
let product2 = {
    name: "iphone",
    price: 7687,
    avg_rating: 4.5,
    totalReviews: 75,
    discount: 10,
    printproductName: function () {
        console.log(this.productName);
    },
    printDiscount() {
        console.log("10%");
    }

}

product1[0]
// console.log(product2);
// console.log(product2["first-name"]);

// product2.first - name;
// console.log(Object.keys(product2));
// console.log(Object.values(product2));
// console.log(Object.entries(product2));
// function a (fun){
//     console.log("a");
//     console.log(fun);
//     fun()
// }

// for(value of product1){
//     console.log(value);
//     num()
//     console.log("b");
// }

// product1.forEach(function(value, index){
//     console.log(value, index);
// });

// function b(fun){
//     console.log("b");
//     console.log(fun);
//     fun()
// }
// let a = function(){
//     console.log("a")
// }
// let res = product2.printproductName()
// console.log(res);
// product2.printDiscount()

// for(value in product2){
//     console.log(product2[value]);
// }

// product1.forEach(function(value,index){
//     console.log(value,index);
// }

// for (value of product1) {
//     console.log(value);
// }

// let { price, printDiscount, avgRating } = product2
// console.log(price, printDiscount(), avgRating);

// for ([Key, value] of Object.entries(product2)) {
//     for (const [key, value] of Object.entries(product2)) {
//         console.log(key, value);
//     }
// }

// let a = [1,2]
// let b = [3,4]

// let c = [...a,...b]
// console.log(...c);

// const [n, p, ...hello] = ["iphone", 9876, 4.5, 35, 10]
// console.log(hello);

// function add(num1,num2){
//     return num1 + num2
// }

function add(numbers){
    console.log(numbers);
}

console.log(add(4,55,543,2));

function add(...numbers){
    let total = 0;
    for(value of numbers){
        test += value
    }
    return total;

}

