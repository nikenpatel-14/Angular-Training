# Hoisting

## 1. List down techniques with examples where hoisting does not work as expected in JS.

> **Answer** :
> Hoisting is a behavior in JavaScript where variable and function declarations are moved to the top of their containing scope during the compilation phase. However, there are certain cases where hoisting does not work as expected:
>
> 1.  With var : At the time of executing the code the variable defined using var are hoisted and initialized with undefined. So it will not throw any error but it will give undefined as output.

```
console.log(a);  // undefined (hoisted)
var a = 10;
console.log(a);  // 10
```

> 2.  With let/const :let/const are hoisted but not initialized. So it will throw reference error if we try to access before initialization. This is because of temporal dead zone.
>     Temporal Dead Zone : The Area/Time between let/const variable hoisted and initialized.

```
console.log(b);  // ReferenceError!
let b = 20;      // Temporal Dead Zone
console.log(b);  // 20
```

> 3.  Function Expression : hoisting a function it will stored it's whole defination.Functions are fully hoisted.

```
greet(); //it doesn't throw any error.

function greet(){
    console.log("welcome to training");
}
```

## 2. Give output:

```
var a = 4;
function greet(){
    b = "hello";
    console.log(b);
    var b;
}
greet();
console.log(b);
```

> **Output** : <br>
> hello <br>
> Uncaught ReferenceError: b is not defined <br> <br>
> **Reason** : In the function greet(), variable b is declared using var, so it is hoisted to the top of the function scope and initialized with undefined. When we assign "hello" to b, it works fine and prints "hello". However, when we try to access b outside the function, it throws a ReferenceError because b is not defined in the global scope.

# Closures

## 1.Write a factorial program of given range: 0 - 10 using closure.

> Go to ./closure.js

## 2.Write an output with explaination.

```
function calculate(x){
    function multiply(y){
        return x*y;
    }
    return multiply;
}

const multiply3 = calculate(3);
const multiply4 = calculate(4);

console.log(multiply3);
console.log(multiply3());

console.log(multiply3(6));
console.log(multiply4(2));
```

> **Output** : <br>
> [Function: multiply] <br>
> NaN <br>
> 18 <br>
> 8 <br><br>
> **Reason** : calculate() return the inner function, The inner function remember the value of it's outer function even if outer function completes it's execution, this behavior is closure.<br>

## 3. Write an output with explanation:

```
function outest(){
    var c = 12;
    function outer(b){
        function inner(){
            console.log(a,b,c);
        }
        let a = 10;
        return inner;
    }
    return outer;
}
let a = 100;
var close = outest()("Hi Closures")
close();
```

> **Output** : <br>
> 10 Hi Closures 12<br><br>
> **Reason** : Due to closure, inner function able to remember the value of outer function even if outer completd executing. Here inner function is able to access the variable a,b,c because of closure.

## 4. Write an output with explanation:

```
function setCount(){
 let number = 10;
 return function(){
    console.log(number++);
    console.log(++number);
 };
}
const counter = setCount();
counter();
counter();
counter();
```

> **Output** : <br>
> 10<br>
> 12<br>
> 12<br>
> 14<br>
> 14<br>
> 16<br><br>
> **Reason** : Due to closure, inner function able to remember the value of outer function even if outer completd executing.

# Spread Operator

## 1. Converts a specified number to an array of digits.

> Answer : Go to ./spreadOperator.js

## 2. What is the output

```
var alphabets = ["A", ..."BCD", "E"];
console.log(alphabets);

```

> **Output** : <br>
> ["A", "B", "C", "D", "E"]

## 3.Guess the output

```
 var newArray = [...[,,]];
 console.log(newArray);
```

> **Output** : <br>
> [ undefined, undefined ] <br>

# Object/Array Destructuring

## Q) What is The Output

## 1.

```
const arrValue = ['one', 'two', 'three', 'four'];
const [ ...x, y] = arrValue;
console.log(x);
```

> **Output** : <br>
> SyntaxError: Rest element must be last element
> instead of this can do [y, ...x] = arrValue; then it will give output as [ 'two', 'three', 'four' ] <br>

## 2.

```
const arrValue = ["one", ["two", "three"]];
const [x, [y, z]] = arrValue;
console.log(x);
console.log([y,z]);
console.log(z);
```

> **Output** : <br>
> one <br>
> [ 'two', 'three' ] <br>
> three <br>

## 3.

```
let arrValue = [10];
let [x = 5,  y = 7] = arrValue;
console.log(x);
console.log(y);
```

> **Output** : <br>
> 10<br>
> 7<br>

## 4.

```
const [a, b, ...[ length ]] = [1, 2, 3];
console.log(a, b, length);
```

> **Output** : <br>
> 1 2 3 <br>

## 5.

```
const [a, b, ...[ length ]] = [1, 2, 3];
console.log(a, b, length);
```

> **Output** : <br>
> 1 2 3 <br>

## 6.

```
const [a, b, ...{ length }] = [1, 2, 3];
console.log(a, b, length);
```

> **Output** : <br>
> 1 2 1 <br>

# Call, apply and bind

## 1.

> Go to ./callApplyBind.js

# Prototype

## 1.Define a program that creates a custom method for the Array or Object prototype, then calls that method on its instance.

> Go to /prototype.js
