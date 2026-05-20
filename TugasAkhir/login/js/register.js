document.getElementById("registerForm").addEventListener("submit", async function(e) {
    e.preventDefault();
    const username = document.getElementById("reg_username").value.trim();
    const email = document.getElementById("reg_email").value.trim();
    const password = document.getElementById("reg_password").value.trim();

    const res = await fetch("https://herisusanta.my.id/javalogin/api/auth.php", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: `action=register&username=${encodeURIComponent(username)}&email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`
    });

    const data = await res.json();
    if (data.status === "success") {
        document.getElementById("message").innerText = "Registrasi berhasil, silakan login!";
        setTimeout(() => { document.querySelector('.cont').classList.toggle('s--signup'); }, 2000);
    } else {
        document.getElementById("message").style.color = "red";
        document.getElementById("message").innerText = data.message || "Gagal registrasi";
    }
});
