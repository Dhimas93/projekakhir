document.addEventListener("DOMContentLoaded", function () {
    const user = localStorage.getItem("username");
    const userInfo = document.getElementById("userInfo");
    const authArea = document.getElementById("authArea");

    if (user && userInfo && authArea) {
        userInfo.innerText = "Halo, " + user;
        authArea.innerHTML = `<button onclick="logout()" class="ui-toggle-btn" style="position:static; margin-left:10px; width:auto; padding:5px 15px;">Logout</button>`;
    }

    window.goLogin = function() { window.location.href = "login/index.html"; };
    window.logout = function() {
        localStorage.removeItem("username");
        location.reload();
    };
});