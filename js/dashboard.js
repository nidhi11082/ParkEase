function goBooking() {
    window.location.href = "booking.html";
}

function showStats() {

    let totalVisitors = visitors.length;
    let revenue = payments.reduce((sum, p) => sum + p.amount, 0);

    document.getElementById("data").innerHTML = `
        <p>Total Visitors: ${totalVisitors}</p>
        <p>Total Revenue: ₹${revenue}</p>
    `;
}