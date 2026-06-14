// 1
function addTwo(num: number): number {
    return num + 2
    // return "hello"
}
addTwo(2)

// 2
function getUpper(Val: string) {
    return Val.toUpperCase
}
getUpper("hello")

// 3and4
function signUp(name: string, email: string, ispaid: boolean) { }

let userLogin = (name: string, email: string, ispaid: boolean = false) => { }


signUp("harry", "harry123.in", true)
userLogin("har", "har@lc.com")

// 5(show a problem for see the problem remove //)

// function getVal(Val):string{
//     if(Val>5){
//         return true
//     }
//     return "200 ok"
// }

//6 in arrow function
const getHello= (s:string):string =>{
    return"heey"
}

// 7 map function
const heros = ["thor","spider","ironman"]
// const heros = [1,2,3]

heros.map((powerfulMan):string =>{
    return `powerfulMan is ${heros}`
})

// 8 void return type
function consoleError(errmsg:string):void{
    console.log(errmsg);
}

// 9 never return type(similar to void)
function handleError(errmsg:string):never{
    throw new Error(errmsg);
}



export { }