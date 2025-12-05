let user = {name:'kushagra', age: 16}
console.log('riya');
console.log(user.name);
//ts is just a dev tool, a wrapper around js that makes your life easier
//tsc creates a .js file
//the errors dont stop you from producing your javascript as well
// we write a lot more code in ts than js but its a safer code

// typescipt types: number, string, boolean, null, undefined, void, object , array, tuples....
// there are more types like any, never, unknown    

// noImplicitAny
// we usually want to avoid any, though, because any isn’t type-checked. 
// Use the compiler flag noImplicitAny to flag any implicit any as error

// when we dont explicitely declaretypes type of a variable is inferred based on the type of its initializer:
let name1 = 'riya'; //inferred string
let name2: string = 'kush'; //annotation