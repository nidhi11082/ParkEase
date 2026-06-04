function login() {

    let u = document.getElementById("user").value;
    let p = document.getElementById("pass").value;

    if (u === "admin" && p === "admin") {
        window.location.href = "analytics.html";
    } else {
        window.location.href = "index.html";
    }
}