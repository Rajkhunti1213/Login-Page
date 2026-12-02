function showMessage() {

    let username = document.getElementById("username").value;

    if (username.trim() === "") {
        alert("Please enter your name");
        return;
    }

    document.getElementById("result").innerHTML =
        "Welcome " + username + "!. you belong in "+ city + " City";

}