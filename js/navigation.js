const pageConfig = {

    dashboard: {
        title: "Tổng quan",
        description: "Tổng quan hoạt động hệ thống"
    },

    bookings: {
        title: "Quản lý đặt phòng",
        description: "Theo dõi và quản lý các đơn đặt phòng"
    },

    calendar: {
        title: "Lịch phòng",
        description: "Theo dõi tình trạng phòng theo thời gian"
    },

    customers: {
        title: "Quản lý khách hàng",
        description: "Thông tin và lịch sử lưu trú khách hàng"
    },

    properties: {
        title: "Cơ sở lưu trú",
        description: "Quản lý các cơ sở thuộc chuỗi lưu trú"
    },

    rooms: {
        title: "Quản lý phòng",
        description: "Quản lý danh sách và tình trạng phòng"
    },

    pricing: {
        title: "Giá và mùa vụ",
        description: "Quản lý giá phòng theo mùa và thời điểm"
    },

    channels: {
        title: "Kênh bán",
        description: "Quản lý nguồn đặt phòng"
    },

    deposits: {
        title: "Cọc và hủy phòng",
        description: "Quản lý tiền cọc và chính sách hoàn tiền"
    },

    roomchange: {
        title: "Ghép và đổi phòng",
        description: "Quản lý việc chuyển đổi và điều phối phòng"
    },

    reports: {
        title: "Báo cáo",
        description: "Thống kê doanh thu và công suất phòng"
    },

    accounts: {
        title: "Quản lý tài khoản",
        description: "Quản lý người dùng và phân quyền"
    }

};


// ===============================
// CHUYỂN TRANG
// ===============================

function showPage(page) {

    if (!pageConfig[page]) return;

    // Kiểm tra đăng nhập
    if (!currentUser) return;

    // Kiểm tra quyền Admin
    if (
        page === "accounts" &&
        currentUser.role !== "admin"
    ) {
        alert("Bạn không có quyền truy cập chức năng này!");
        return;
    }

    // Highlight menu
    document.querySelectorAll(".menu-item").forEach(item => {

        item.classList.toggle(
            "active",
            item.dataset.page === page
        );

    });

    // Cập nhật tiêu đề
    document.getElementById("topbarTitle").textContent =
        pageConfig[page].title;

    // Render nội dung
    if (page === "dashboard") {

        renderDashboard();

    } else {

        renderComingSoon(page);

    }

}


// ===============================
// CÁC MÀN HÌNH CHỜ PHÁT TRIỂN
// ===============================

function renderComingSoon(page) {

    const config = pageConfig[page];

    document.getElementById("pageContent").innerHTML = `

        <div class="dashboard-heading">
            <h4>${config.title}</h4>
            <p>${config.description}</p>
        </div>

        <div class="dashboard-panel text-center py-5">

            <div style="font-size:45px;color:#3985c5">
                <i class="bi bi-tools"></i>
            </div>

            <h5 class="mt-3">${config.title}</h5>

            <p class="text-secondary mt-2">
                Chức năng đang trong kế hoạch phát triển
                của hệ thống StayManager.
            </p>

        </div>

    `;

}


// ===============================
// KHỞI TẠO ĐIỀU HƯỚNG
// ===============================

function initNavigation() {

    document.querySelectorAll(".menu-item").forEach(item => {

        item.addEventListener("click", () => {

            showPage(item.dataset.page);

        });

    });

    document.getElementById("sidebarToggle")
        .addEventListener("click", () => {

            document.getElementById("app")
                .classList.toggle("sidebar-collapsed");

        });

}
