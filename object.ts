const user= {
    name:"hemm",
    email:"hem@lm.com",
    isActive:true
}

//the way to use object as a parameter in function

// 1 not good practice
function createUser({name: string, ispaid: boolean}){}//create fun. and use object as a parameter

createUser({name:"heram",ispaid:true});//pass value in function as object

// 2 good practice
function createCource():{name: string,price:number}{
    return {name :"reactjs" , price: 400}
}

// 3
function createWeb({name: string, ispaid: boolean}){}

let newUser={name: "halim", ispaid: false, email:"halim@ma.com"}

createWeb(newUser)

export{}