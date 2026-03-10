
let person1 = {
    firstname : "Aayush",
    lastname: "Panchasara",
    fullname: function(prefix, suffix){
        return prefix + " " + this.firstname + " " + this.lastname + " " + suffix;
    }
}

let person2 = {
    firstname : "Niken",
    lastname: "Patel",       
    
}


console.log(person1.fullname.call(person2, "good morning","how are you?"));

console.log(person1.fullname.apply(person2, ["hello", "have you done breakfast?"]));

let bindFullname = person1.fullname.bind(person2, "hi", "where are you from?");
console.log(bindFullname());

