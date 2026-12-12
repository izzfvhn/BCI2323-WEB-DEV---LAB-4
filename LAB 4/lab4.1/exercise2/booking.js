function Booking(customerName, movieName, timeSlot, numberOfTickets) {
    this.customerName = customerName;
    this.movieName = movieName;
    this.timeSlot = timeSlot;
    this.numberOfTickets = numberOfTickets;
}


Booking.prototype.calculateTotalPrice = function () {
    var pricePerTicket = 0;

    if (this.movieName == "Avengers: Endgame") {
        pricePerTicket = 15;
    }
    else if (this.movieName == "Joker") {
        pricePerTicket = 12;
    }
    else if (this.movieName == "The Lion King") {
        pricePerTicket = 10;
    }

    return pricePerTicket * this.numberOfTickets;
};

document.getElementById("bookingForm").addEventListener("submit", function (event) {
    event.preventDefault();

    var name = document.getElementById("customerName").value;
    var movie = document.getElementById("movieName").value;
    var slot = document.getElementById("timeSlot").value;
    var numberOfTickets = document.getElementById("numberOfTickets").value;
    
    var booking = new Booking(name, movie, slot, numberOfTickets);
    var total = booking.calculateTotalPrice();

    var message = "Thank you for purchasing, " + booking.customerName + "!  " + booking.numberOfTickets + " tickets for " + booking.movieName + " (" + booking.timeSlot + "). Total: RM " + total;

    document.getElementById("output").textContent = message;
    alert(message);
});