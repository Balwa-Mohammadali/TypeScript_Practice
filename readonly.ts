type User = {
    readonly _id: string// readonly show id is never been change after once
    name: string
    email: string
    isActive: boolean
    creditDetail?: number// "?" is show this is optional 
}

let newUser: User = {
    _id: "123",
    name: "gam",
    email: "gam@l.com",
    isActive: true
}

newUser.email = "gdg@l.in"
// newUser._id="333"   not change show error

