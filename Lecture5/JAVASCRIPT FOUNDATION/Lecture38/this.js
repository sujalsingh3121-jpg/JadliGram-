"use strict"

// let student = {
//     name : "Aman",
//     printName: function(){
//         console.log("hII",this.name);
//     }
// }
// student.printName()

// let student2 = {
//     name : "Pritam",
//     printName : student.printName
// }
// student2.printName()

// let product = {
//     name : "Iphone",
//     printName : function ()  {
//         const print = () =>{
//         console.log(this.name);
//         }
//         print()
//     }
// }
// product.printName()

let nestedFunction = {
    name : "Something",
    fun: function(){
        let name = "Something"
        let product = {
            name: "iphone",
            printName: function (){
                const print = () => {
                    console.log(this.name);
                }
                print()

            }
        }
        product.printName()
    }
}
nestedFunction.fun()