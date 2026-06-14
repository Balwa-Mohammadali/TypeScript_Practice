"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// 1
function addTwo(num) {
    return num + 2;
    // return "hello"
}
addTwo(2);
// 2
function getUpper(Val) {
    return Val.toUpperCase;
}
getUpper("hello");
// 3and4
function signUp(name, email, ispaid) { }
var userLogin = function (name, email, ispaid) {
    if (ispaid === void 0) { ispaid = false; }
};
signUp("harry", "harry123.in", true);
userLogin("har", "har@lc.com");
// 5(show a problem for see the problem remove //)
// function getVal(Val):string{
//     if(Val>5){
//         return true
//     }
//     return "200 ok"
// }
//6 in arrow function
var getHello = function (s) {
    return "heey";
};
// 7 map function
var heros = ["thor", "spider", "ironman"];
// const heros = [1,2,3]
heros.map(function (powerfulMan) {
    return "powerfulMan is ".concat(heros);
});
// 8 void return type
function consoleError(errmsg) {
    console.log(errmsg);
}
// 9 never return type(similar to void)
function handleError(errmsg) {
    throw new Error(errmsg);
}
