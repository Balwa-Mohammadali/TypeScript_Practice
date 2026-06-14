// type aliases reduce the length of function defination

type point = {
    x:number;
    y:number;
};

function coordinate(pt:point){
    console.log(pt.x);
    console.log(pt.y);
}

coordinate({x:100,y:200})


export{}