//Write a factorial program of given range: 0 - 10 using closure.
function factorial(){
    var fact = 1;           
    return function (num) {
        if(num === 0 || num === 1){
            return fact;
        }   
        for(var i = 2; i <= num; i++){
            fact = fact * i;
        }
        return fact;
    }
}

var factorialOf = factorial();
console.log(factorialOf(5));
