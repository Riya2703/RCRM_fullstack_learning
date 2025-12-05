//strings
let greetings : string = 'Hey riya, nice meeting you, how was your day??';
// greetings = 6 not allowed

console.log(greetings.toLowerCase());
export{} //removes blocked scope squiggly line

//numbers
let userId: number = 27;
userId.toExponential();

//boolean
let isLoggedIn: boolean = false;
isLoggedIn.valueOf();

//here in all above cases youre overusing ts because ts is already smart enough to infer types,
//hence assigning and explicitely defining doesnt makes sense and its not a good practice

//any type
//let hero ; 
//here ts has no idea what to infer the value, so here you should declare explicitely
let hero : string;
function getHero(){
    return 'thor';
}
hero = getHero(); 
//to avoid any there is a setting in tsconfig file noimplicitany to avoid any!

