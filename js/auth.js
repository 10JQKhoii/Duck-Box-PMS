
const demoUsers = [
    {
        username: "admin",
        password: "admin123",
        name: "Quản trị viên",
        role: "admin"
    },
    {
        username: "staff",
        password: "staff123",
        name: "Nhân viên",
        role: "staff"
    }
];

let currentUser = null;

function handleLogin(event) {
    event.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;
    const error = document.getElementById("loginError");

    const user = demoUsers.find(item =>
        item.username === username &&
        item.password === password
    );

    if (!user) {
        error.textContent = "Tên đăng nhập hoặc mật khẩu không chính xác!";
        return;
    }

    sessionStorage.setItem("staymanagerUser", JSON.stringify({
        username: user.username,
        name: user.name,
        role: user.role
    }));

    window.location.href = "dashboard.html";
}

function getCurrentUser() {
    const userData = sessionStorage.getItem("staymanagerUser");

    if (!userData) return null;

    try {
        const user = JSON.parse(userData);

        if (
            !user ||
            !["admin", "staff"].includes(user.role) ||
            typeof user.username !== "string" ||
            typeof user.name !== "string"
        ) {
            sessionStorage.removeItem("staymanagerUser");
            return null;
        }

        return user;
    } catch {
        sessionStorage.removeItem("staymanagerUser");
        return null;
    }
}

function handleLogout() {
    if (!confirm("Bạn có chắc chắn muốn đăng xuất?")) return;

    sessionStorage.removeItem("staymanagerUser");
    window.location.href = "index.html";
}

document.addEventListener("DOMContentLoaded", function() {
    const loginForm = document.getElementById("loginForm");

    if (loginForm) {
        if (getCurrentUser()) {
            window.location.replace("dashboard.html");
            return;
        }

        loginForm.addEventListener("submit", handleLogin);
    }

    const logoutBtn = document.getElementById("logoutBtn");

    if (logoutBtn) {
        logoutBtn.addEventListener("click", handleLogout);
    }
});
