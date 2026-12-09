// console.log(a);
// var a = 565;
// let a = 6;
// const a = 3;

// addNum()
// function addNum(){
//     console.log("Hello");
// }

// AddTwoNum()

// let AddTwoNum = function(){
//     console.log("function expression")
// }

// var x = 9;
// function random (){
//     console.log(x);
//     // var x = 3
// }
// random()

// let city = "Delhi"
// function printCity() {
//     console.log(city);
// }
// function random(fn) {
//     let city = "Varansi"
//     fn()
// }
// return(printCity()) //call back function :

// function random(fn){
//     let city = "Varanasi"
//     function printCity(){
//         console.log(city);
//     }
//     return printCity
// }

// let printCity = random();
// printCity()

function outer() {
    function inner() {
        console.log(username);
    }
    return inner
}
const inner = outer()
let username = "sujal"
inner()

function fun1() {
    let username = "sujal"
    function fun2() {
        function fun3() {
            function fun4() {
                console.log(username);
            }
            fun4();
        }
        fun3();
    }
    fun2();
}
fun1();
