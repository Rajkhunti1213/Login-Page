function showMessage() {

    let username = document.getElementById("username").value;
    let city = document.getElementById("city").value;

    if (username.trim() === "") {
        alert("Please enter your name");
        return;
    }

    document.getElementById("result").innerHTML =
        "Welcome " + username + "!. you belong in "+ city + " City";

}