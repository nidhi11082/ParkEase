function goHome() {
    window.location.href = "index.html";
}

window.onload = function () {

    let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

    let revenue = 0;
    let tickets = 0;
    let rideCount = {};

    bookings.forEach(b => {

        revenue += b.amount;
        tickets += b.seats.length;

        rideCount[b.rideName] = (rideCount[b.rideName] || 0) + 1;
    });

    animateValue("totalBookings", bookings.length);
    animateValue("totalRevenue", revenue, "₹");
    animateValue("totalTickets", tickets);

    // POPULAR RIDES
    let stats = "";

    for (let r in rideCount) {
        stats += `<p>${r} → ${rideCount[r]} bookings</p>`;
    }

    document.getElementById("rideStats").innerHTML = stats;

    // CHART
    let chartHTML = "";

    for (let r in rideCount) {
        chartHTML += `
            <div class="bar" style="width:${rideCount[r]*40}px">
                ${r}
            </div>
        `;
    }

    document.getElementById("chart").innerHTML = chartHTML;
};

// 🔥 NUMBER ANIMATION
function animateValue(id, value, prefix = "") {

    let el = document.getElementById(id);
    let start = 0;

    let interval = setInterval(() => {
        start += Math.ceil(value / 20);
        if (start >= value) {
            start = value;
            clearInterval(interval);
        }
        el.innerText = prefix + start;
    }, 30);
}