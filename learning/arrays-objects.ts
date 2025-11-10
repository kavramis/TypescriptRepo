//Generic type array
let users : Array<string | number> ; 
users = ['1', 2, '3', 4];

// Tuple type array
let userx: [string, number];
userx = ['1', 2];
//Exactly two elements one string and one number

//----------------------------
//Not null type 
// let notNullObject : {} = null; //Error
let notNullObject : {} = 'someValue'; //Ok;

//--------------
//Record Type
//Generic type Record<Keys, Type>
let userRecord: Record<string, string | number>;
//Record keys are strings and values are string or number