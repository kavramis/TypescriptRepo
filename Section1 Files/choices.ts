enum Role {
    Admin = 1,
    Editor = 2,
    User = 3
}

// Literal types 

let literalValue : 'specificString1' | 'specificString2' | 'specificString3';


literalValue = 'specificString2'// valid ; 
// literalValue = 'specificString4' // invalid;

//Tuple to Literal 

let possibleValues : [ 1 | -1 , string]; 
// Two elements the first can be either 1 or -1 and the second is a string 

type CustomType = 'admin' | 'editor' | 'user';

function access (role:CustomType){}