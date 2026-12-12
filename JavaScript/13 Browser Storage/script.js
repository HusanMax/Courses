// local storage
localStorage.setItem('fon', 'light');

localStorage.setItem('fon', 'dark');

const mode = localStorage.getItem('fon');

console.log(mode);

localStorage.setItem('name', 'Kamron');
localStorage.setItem('password', '12312312');

const firstName = localStorage.getItem('name');
console.log(firstName);

localStorage.removeItem('password');

localStorage.setItem('loggedIn', true);

//session storage
sessionStorage.setItem('token', '123123123')

sessionStorage.setItem('token', '321312')

const tokenSave = sessionStorage.getItem('token')
console.log(tokenSave)

// sessionStorage.removeItem('token')

// sessionStorage.clear()