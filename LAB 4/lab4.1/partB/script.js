var car = {
    make: "Toyota",
    model: "Innova",
    year: 2011,
    colour: "Silver",

    displayInfo: function () {
        alert("Make: " + this.make + "\nModel: " + this.model + "\nYear: " + this.year + "\nColour: " + this.colour);
    },
    

//calculator

calculateAge: function () {
    var currentYear = new Date().getFullYear();
    var age = currentYear - this.year;
    alert("The car is " + age + "years old");
}, 

//colour
changeColour: function (newColour) {
    this.colour = newColour;
    alert("The colour has been changed to " + newColour);
}

};
car.displayInfo(),
car.calculateAge(),
car.changeColour("Black");
//car.displayInfo();




