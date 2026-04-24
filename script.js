let count = 0;

/* LOGIN */
function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if (user !== "" && pass !== "") {
        document.getElementById("loginPage").style.display = "none";
        document.getElementById("mainSite").style.display = "block";
    } else {
        alert("Enter details");
    }
}

/* CART */
function addToCart() {
    count++;
    document.getElementById("cartCount").innerText = count;
}

/* BUY */
function buyNow(product) {
    alert(product + " purchased successfully 🚀");
}

/* EXPLORE BUTTON */
function scrollToProducts() {
    document.getElementById("products").scrollIntoView({
        behavior: "smooth"
    });
}