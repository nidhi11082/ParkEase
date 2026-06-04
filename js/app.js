let filteredRides = [...rides];

/* 🎯 RENDER RIDES */
function renderRides(data){

    let container = document.getElementById("rideContainer");
    container.innerHTML = "";

    data.forEach(r => {

        let card = document.createElement("div");
        card.className = "ride-card";

        card.innerHTML = `
            <img src="${r.img}">
            <div class="ride-info">
                <h3>${r.name}</h3>
                <p>⭐ ${r.rating}</p>
                <p>₹${r.price}</p>
            </div>
        `;

        card.onclick = () => {
            localStorage.setItem("rideId", r.id);
            window.location.href = "booking.html";
        };

        container.appendChild(card);
    });
}

/* 🔥 FILTER + SORT */
function applyFilters(){

    let search = document.getElementById("searchInput").value.toLowerCase();
    let type = document.getElementById("typeFilter").value;
    let sort = document.getElementById("sortOption").value;

    let result = rides.filter(r => {

        let matchSearch = r.name.toLowerCase().includes(search);
        let matchType = type ? r.type === type : true;

        return matchSearch && matchType;
    });

    if(sort === "priceLow"){
        result.sort((a,b)=>a.price - b.price);
    }
    else if(sort === "priceHigh"){
        result.sort((a,b)=>b.price - a.price);
    }
    else if(sort === "rating"){
        result.sort((a,b)=>b.rating - a.rating);
    }

    renderRides(result);
}

/* 📊 CROWD GRAPH */
function loadCrowdGraph(){

    const ctx = document.getElementById('crowdChart');

    const crowdData = [20, 40, 80, 100, 90, 70, 30];

    /* 🎯 LABEL LOGIC */
    function getLabel(val){
        if(val < 40) return "Low";
        if(val < 75) return "Medium";
        return "Peak";
    }

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ["9AM","11AM","1PM","3PM","5PM","7PM","9PM"],
            datasets: [{
                label: "Crowd Level",
                data: crowdData,
                backgroundColor: [
                    "#22c55e",
                    "#84cc16",
                    "#facc15",
                    "#ef4444",
                    "#f97316",
                    "#38bdf8",
                    "#22c55e"
                ],
                borderRadius: 6
            }]
        },
        options: {
            plugins: {
                legend: {
                    labels: { color: "white" }
                },
                tooltip: {
                    callbacks: {
                        label: function(context){
                            let val = context.raw;
                            return ` ${val}% (${getLabel(val)})`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    ticks: { color: "white" },
                    grid: { color: "rgba(255,255,255,0.1)" }
                },
                y: {
                    beginAtZero: true,
                    max: 100,
                    ticks: { color: "white" },
                    grid: { color: "rgba(255,255,255,0.1)" }
                }
            }
        },
        plugins: [{
            id: 'customLabels',
            afterDatasetsDraw(chart){

                const {ctx} = chart;

                chart.data.datasets.forEach((dataset, i)=>{
                    const meta = chart.getDatasetMeta(i);

                    meta.data.forEach((bar, index)=>{
                        let val = dataset.data[index];
                        let label = getLabel(val);

                        ctx.fillStyle = "white";
                        ctx.font = "12px Poppins";
                        ctx.textAlign = "center";

                        ctx.fillText(label, bar.x, bar.y - 5);
                    });
                });
            }
        }]
    });
}

/* INIT */
renderRides(rides);
loadCrowdGraph();