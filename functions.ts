
function add(a : number, b : number) : number{
    return a + b;
}

function log (message : string) : void {

    console.log(message);
}

//never type
// a function that never returns a value - never completes
function error (message : string) : never {
    throw new Error(message);
}
//example 1
function performJob(cb : Function){
    cb();
}
//example 2 
function performTask(cb : (msg:string) => void){
    cb("Task completed" );
}

const logMsg = (msg:string) =>{ console.log(msg)}

performTask(logMsg);


type User = {
    name : string;
    id : number;
    greet : () => string;
}

let user = {
    name : "John",
    id : 1,
    greet () {
        return "Hello, " + this.name;
    }
}