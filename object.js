var user = {
    name: "hemm",
    email: "hem@lm.com",
    isActive: true
};
//the way to use object as a parameter in function
// 1 not good practice
function createUser(_a) {
    var string = _a.name, boolean = _a.ispaid;
} //create fun. and use object as a parameter
createUser({ name: "heram", ispaid: true }); //pass value in function as object
// 2 good practice
function createCource() {
    return { name: "reactjs", price: 400 };
}
// 3
function createWeb(_a) {
    var string = _a.name, boolean = _a.ispaid;
}
var newUser = { name: "halim", ispaid: false, email: "halim@ma.com" };
createWeb(newUser);
