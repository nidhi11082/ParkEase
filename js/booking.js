let ride, selectedSeats = [], selectedTime = "";

/* 🔥 GLOBAL CART */
let cart = JSON.parse(localStorage.getItem("cart")) || [];

/* 🚀 PAGE LOAD */
window.onload = function(){

    let id = localStorage.getItem("rideId");
    ride = rides.find(r => r.id == id);

    if(!ride) return;

    document.getElementById("rideTitle").innerText = ride.name;

    createTimeSlots();
    createSeats();
    updateCartUI();
    loadRecommendations();
};

/* 🕐 TIME */
function createTimeSlots(){
    let times = ["10AM","12PM","3PM","6PM"];
    let c = document.getElementById("timeSlots");
    c.innerHTML = "";

    times.forEach(t=>{
        let d = document.createElement("div");
        d.className = "time";
        d.innerText = t;

        d.onclick = ()=>{
            document.querySelectorAll(".time").forEach(x=>x.classList.remove("selectedTime"));
            d.classList.add("selectedTime");
            selectedTime = t;
        };

        c.appendChild(d);
    });
}

/* 💺 SEATS */
function createSeats(){
    let g = document.getElementById("seatGrid");
    g.innerHTML = "";

    for(let i=1;i<=32;i++){
        let s = document.createElement("div");
        s.className = "seat";
        s.innerText = i;

        s.onclick = ()=>{
            s.classList.toggle("selectedSeat");

            if(selectedSeats.includes(i))
                selectedSeats = selectedSeats.filter(x=>x!==i);
            else
                selectedSeats.push(i);
        };

        g.appendChild(s);
    }
}

/* ➕ ADD RIDE */
function addRide(){

    if(!selectedTime || selectedSeats.length === 0){
        alert("Select time & seats!");
        return;
    }

    cart.push({
        ride: ride,
        time: selectedTime,
        seats: [...selectedSeats]
    });

    localStorage.setItem("cart", JSON.stringify(cart));

    selectedSeats = [];
    selectedTime = "";

    createSeats();
    createTimeSlots();

    updateCartUI();
}

/* 🧾 CART UI */
function updateCartUI(){

    let div = document.getElementById("cart");
    div.innerHTML = "";

    let total = 0;

    cart.forEach((c,i)=>{
        total += c.ride.price;

        div.innerHTML += `
            <div class="cart-card">
                ${c.ride.name} (${c.time})
                <button onclick="removeRide(${i})">❌</button>
            </div>
        `;
    });

    div.innerHTML += `<h4>Total ₹${total}</h4>`;
}

/* ❌ REMOVE */
function removeRide(i){
    cart.splice(i,1);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartUI();
}

/* 💳 OPEN PAYMENT */
function openPayment(){
    if(cart.length === 0){
        alert("Add rides first!");
        return;
    }
    document.getElementById("paymentModal").style.display = "flex";
}

/* 💳 PAYMENT TYPE SWITCH */
function changePayment(){

    let type = document.getElementById("paymentType").value;
    let div = document.getElementById("paymentFields");

    if(type === "card"){
        div.innerHTML = `
            <input class="input" placeholder="Card Number">
            <input class="input" placeholder="MM/YY">
            <input class="input" placeholder="CVV">
        `;
    }
    else if(type === "upi"){
        div.innerHTML = `
            <input class="input" placeholder="Enter UPI ID">
        `;
    }
    else{
        div.innerHTML = "";
    }
}

/* 🎟 CONFIRM PAYMENT + REAL QR */
function confirmPayment(){

    document.getElementById("paymentModal").style.display = "none";

    let total = 0;
    let ridesText = "";
    let ridesData = [];

    cart.forEach(c=>{
        total += c.ride.price;

        ridesText += `${c.ride.name} | ${c.time}\n`;

        ridesData.push({
            name: c.ride.name,
            time: c.time,
            seats: c.seats.join(",")
        });
    });

    /* SAVE FOR TICKET PAGE */
    localStorage.setItem("ticketData", JSON.stringify({
        rides: ridesData,
        total: total
    }));

    /* 🔥 LOCAL QR (CHANGE IP IF NEEDED) */
    let qrURL = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=http://10.3.60.222:5500/ticket.html`;

    document.getElementById("ticket").innerHTML = `
        <div class="ticket-air" id="ticketBox">

            <div class="ticket-left">
                <h2>🎢 HappyWave</h2>
                <pre>${ridesText}</pre>
                <h3>Total: ₹${total}</h3>
            </div>

            <div class="ticket-right">
                <img src="${qrURL}" />
                <p>SCAN</p>
            </div>

        </div>

        <button class="glow-btn" onclick="downloadTicket()">Download Ticket</button>
    `;

    localStorage.removeItem("cart");

    launchConfetti();
}

/* 📥 DOWNLOAD */
function downloadTicket(){
    let t = document.getElementById("ticketBox").innerText;

    let blob = new Blob([t], {type:"text/plain"});
    let a = document.createElement("a");

    a.href = URL.createObjectURL(blob);
    a.download = "HappyWave_Ticket.txt";

    a.click();
}

/* 🎉 CONFETTI */
function launchConfetti(){

    let c = document.getElementById("confetti-container");

    for(let i=0;i<60;i++){
        let d = document.createElement("div");
        d.className = "confetti";

        d.style.left = Math.random()*100 + "vw";
        d.style.background = ["#facc15","#ec4899","#38bdf8","#22c55e"][Math.floor(Math.random()*4)];
        d.style.animationDuration = (2 + Math.random()*2) + "s";

        c.appendChild(d);

        setTimeout(()=>d.remove(),3000);
    }
}

/* ⭐ RECOMMENDATION + NEARBY */
function loadRecommendations(){

    let recommendDiv = document.getElementById("recommend");
    let nearbyDiv = document.getElementById("nearby");

    recommendDiv.innerHTML = "";
    nearbyDiv.innerHTML = "";

    /* 🎯 SMART RECOMMENDATION */
    let recommended = rides
        .filter(r =>
            r.type === ride.type &&   // same category
            r.id !== ride.id
        )
        .sort((a,b) => b.rating - a.rating) // high rating first
        .slice(0,4);

    /* 📍 SMART NEARBY */
    let nearby = rides
        .filter(r =>
            r.type === ride.type && 
            r.id !== ride.id
        )
        .sort((a,b) =>
            Math.abs(a.price - ride.price) - Math.abs(b.price - ride.price)
        ) // closest price = similar experience
        .slice(4,8);

    /* UI */
    recommended.forEach(r=>{
    recommendDiv.innerHTML += `
        <div class="rec-card" onclick="selectNewRide(${r.id})">
            <img src="${r.img}">
            <p>${r.name}</p>
            <small>⭐ ${r.rating}</small>
        </div>
    `;
});

    nearby.forEach(r=>{
        nearbyDiv.innerHTML += `
            <div class="rec-card" onclick="selectNewRide(${r.id})">
                <img src="${r.img}">
                <p>${r.name}</p>
                <small>₹${r.price}</small>
            </div>
        `;
    });
}

/* 🔄 SWITCH RIDE */
function selectNewRide(id){

    ride = rides.find(r => r.id == id);

    document.getElementById("rideTitle").innerText = ride.name;

    selectedSeats = [];
    selectedTime = "";

    createSeats();
    createTimeSlots();
}