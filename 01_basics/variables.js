const accountId = 144553
let accountEmail = "farzan@gmail.com"
var accountPassword = "12345"
accountCity = "Jaipur"
let accountState

// accountId =2

/*
prefer not to use var due to problem in block scope and functional scope
*/

accountEmail = "hc@gmail.com"
accountPassword = "212121"
accountCity = "Bengaluru"

console.log(accountId);
console.table([accountId,accountEmail,accountPassword,accountCity,accountState])
