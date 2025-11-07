function generateError(msg?:string){
    throw new Error(msg);
}

// generateError();

// generateError("Custom error message");

let input = null;

const didProvideInput = input || false; // Returns: false (because null is falsy)
const didProvideInput2 = input ?? 'default value'; // Returns: 'default value' (because null is nullish)