function logAndThrow(errorMessage:string) : never {
    console.error(errorMessage);
    throw new Error(errorMessage)
}



const logMsg = (msg:string) => {
    console.log("Logging message: " + msg)
}

//function type definition
function performJob(cb:(m:string) => void) {
cb("Helloasdasd");
}


performJob(logMsg);