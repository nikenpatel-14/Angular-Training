interface Address{
    city: string,
    pincode: number,
    street: string
}
interface PersonalInfo extends Address{
    firstName: string,
    lastName: string,
    age: number,
    contactNumbers: string[],
    
    getFullName(): string,
    getFullAddress() : string
}

var Person: PersonalInfo = {
    firstName: "John",
    lastName: "Doe",
    age: 30,
    contactNumbers: ["1234567890", "0987654321"],
    city: "New York",
    pincode: 10001,
    street: "123 Main St",
    getFullName: function() {
        return this.firstName + " " + this.lastName;
    },
    getFullAddress: function() {
        return this.street + ", " + this.city + ", " + this.pincode;
    }
}

console.log("Full Name: " + Person.getFullName());
console.log("Full Address: " + Person.getFullAddress());
console.log("Contact Numbers: " + Person.contactNumbers.join(", "));