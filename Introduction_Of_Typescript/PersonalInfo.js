var Person = {
    firstName: "Niken",
    lastName: "Patel",
    age: 20,
    contactNumbers: ["1234567890", "0987654321"],
    city: "Mehsana",
    pincode: 384002,
    street: "55,shayona park",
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
