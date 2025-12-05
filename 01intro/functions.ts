function add2(num: number){
    return num+2;
}
//console.log(add2('3'));//shouldnt be allowed 32
console.log(add2(10));

//ts allows you to define values of both input and outputtypes of functions
//Parameter type annotations
function greet(name:string){
    console.log('hey '+name.toUpperCase+'!!')
}
//when a parameter has a type annotation , args to that func will be checked
//greet(42)// typechecked and not allowed

//return type annotation
//ts generally infers return type based on return statements
function getFavNumber(){ //type inferred
    return 27;
}
function getFaNum(num:number):number{ 
    return 29;
}
//functions which return promises, use Promise type
async function getFavNumber1(): Promise<number>{
    return 27;
}
//Anonymous Functions
const names = ["Alice", "Bob", "Eve"];

// Contextual typing for function - parameter s inferred to have type string
names.forEach(function (s) {
  console.log(s.toUpperCase());
});

// Contextual typing also applies to arrow functions
names.forEach((s) => {
  console.log(s.toUpperCase());
});

/*Even though the parameter s didn’t have a type annotation, 
TypeScript used the types of the forEach function, along with the inferred type of the array, 
to determine the type s will have.
This process is called contextual typing because 
the context that the function occurred within informs what type it should have*/

//union types
function getVal(num: number):string | boolean{
    if(num>5){
        return true;
    }
    return '200 OK'
}
// arrow functions
const getHello = (s:string):string => {
    return " ";
}

const heros = ['spiderman', 'batman','ironman'];
heros.map((hero):string =>{
    return `hero is ${heros}`;
})

function consoleError(errormsg: string):void{
    console.log(errormsg);
}

function handleErrorMsg(errormsg:string):never{
    throw new Error(errormsg);
}
//forceful termination of the program
export{}