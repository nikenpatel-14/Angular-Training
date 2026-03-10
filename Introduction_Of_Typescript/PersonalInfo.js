var Person = {
    firstName: "John",
    lastName: "Doe",
    age: 30,
    contactNumbers: ["1234567890", "0987654321"],
    city: "New York",
    pincode: 10001,
    street: "123 Main St",
    getFullName: function () {
        return this.firstName + " " + this.lastName;
    },
    getFullAddress: function () {
        return this.street + ", " + this.city + ", " + this.pincode;
    }
};
console.log("Full Name: " + Person.getFullName());
console.log("Full Address: " + Person.getFullAddress());
console.log("Contact Numbers: " + Person.contactNumbers.join(", "));
