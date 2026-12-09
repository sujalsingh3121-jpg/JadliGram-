// function outer() {
//     const a = 5;
//     function inner() {
//         // let a = 6;
//         console.log(a);
//     }
//      a = 24;
//     return inner;
// }
// const response = outer();
// console.log(response());

function outer(){
    let count = 0;
    function counter(){
        count = count + 1;
        console.log(count);
    }
    return counter
}
const counter1 = outer();
counter1();
counter1();
counter1();