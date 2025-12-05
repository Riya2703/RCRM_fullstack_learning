const User = {
    name:'kushagra',
    age: 16,
    email: 'kushagra183@gmail.com',
    isActive: true
}

function createUser(User:{name:string, isPaid:boolean}){}
let newUser = {name:'kush', isPaid:false, email:'h@h.com'}
createUser({name:'kush', isPaid:false});
// createUser({name:'kush', isPaid:false,email:'h@h.com'}); email not allowd
createUser(newUser);

function createCourse():{name:string, price:number}{
    return {name:'typescript', price:3999};
}
export{}