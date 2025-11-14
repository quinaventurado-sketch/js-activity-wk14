document.addEventListener("DOMContentLoaded", function () {
    const button = document.getElementById("button");
    button.addEventListener("click", function () {
        let isUserReady = confirm("Are you ready to play the game?");
        console.log(isUserReady);
        if (isUserReady) {
            alert("User Confirmation Status!");
            document.getElementById("result").textContent = "User is Ready wowwwwwwers!";
        } else {
            document.getElementById("result").textContent = "User is not ready.";
        }
    });
});