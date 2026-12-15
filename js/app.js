
document.addEventListener("DOMContentLoaded", function() {

    const user = getCurrentUser();

    if (!user) {
        window.location.replace("index.html");
        return;
    }

    document.getElementById("userName").textContent = user.name;

    document.getElementById("roleLabel").textContent =
        user.role === "admin" ? "Quản trị viên" : "Nhân viên";

    document.querySelectorAll(".admin-only").forEach(item => {
        item.style.display = user.role === "admin" ? "flex" : "none";
    });

    document.getElementById("logoutBtn").addEventListener("click", handleLogout);

    initNavigation();

    updateCurrentDate();

    showPage("dashboard");

});

function updateCurrentDate() {
    const dateElement = document.getElementById("currentDate");

    const now = new Date();

    dateElement.textContent = now.toLocaleDateString("vi-VN", {
        weekday: "long",
        day: "2-digit",
        month: "2-digit",
        year: "numeric"
    });
}
