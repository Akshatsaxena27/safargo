// SIMPLE FARE CALCULATOR (DEMO)

document.querySelector(".booking form").addEventListener("submit", function(e) {
    e.preventDefault();

    let vehicle = document.querySelectorAll("select")[1].value;

    let pricePerKm = {
        "Hatchback": 10,
        "Sedan": 12,
        "SUV": 17,
        "Mercedes": 26
    };

    let distance = 10; // demo fixed distance (can upgrade later)

    if (!vehicle) {
        alert("Please select vehicle");
        return;
    }

    let fare = pricePerKm[vehicle] * distance;

    alert("Estimated Fare: ₹" + fare);
});