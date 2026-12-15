
let revenueChart = null;

// ===============================
// RENDER DASHBOARD
// ===============================

function renderDashboard() {

    const content = document.getElementById("pageContent");

    content.innerHTML = `

        <div class="dashboard-heading">

            <h4>Chào mừng đến với StayManager!</h4>

            <p>
                Theo dõi hoạt động kinh doanh của toàn bộ
                chuỗi khách sạn và homestay.
            </p>

        </div>


        <!-- THỐNG KÊ -->

        <div class="stats-grid">

            <div class="stat-card">

                <div class="stat-info">
                    <p>Tổng số phòng</p>
                    <h3>55</h3>
                    <small>Trên 3 cơ sở lưu trú</small>
                </div>

                <div class="stat-icon icon-blue">
                    <i class="bi bi-door-open"></i>
                </div>

            </div>


            <div class="stat-card">

                <div class="stat-info">
                    <p>Phòng đang có khách</p>
                    <h3>32</h3>
                    <small>58,2% tổng số phòng</small>
                </div>

                <div class="stat-icon icon-green">
                    <i class="bi bi-person-check"></i>
                </div>

            </div>


            <div class="stat-card">

                <div class="stat-info">
                    <p>Phòng trống</p>
                    <h3>15</h3>
                    <small>Chưa có khách lưu trú</small>
                </div>

                <div class="stat-icon icon-orange">
                    <i class="bi bi-key"></i>
                </div>

            </div>


            <div class="stat-card">

                <div class="stat-info">
                    <p>Đơn đặt phòng</p>
                    <h3>28</h3>
                    <small>Dữ liệu minh họa</small>
                </div>

                <div class="stat-icon icon-purple">
                    <i class="bi bi-journal-check"></i>
                </div>

            </div>

        </div>


        <!-- BIỂU ĐỒ VÀ HOẠT ĐỘNG -->

        <div class="dashboard-grid">

            <div class="dashboard-panel">

                <div class="panel-header">

                    <h5>Thống kê doanh thu</h5>

                    <select id="revenuePeriod">
                        <option value="month">7 tháng gần đây</option>
                        <option value="year">Theo quý</option>
                    </select>

                </div>

                <div class="chart-container">
                    <canvas id="revenueChart"></canvas>
                </div>

            </div>


            <div class="dashboard-panel">

                <div class="panel-header">
                    <h5>Hoạt động gần đây</h5>
                </div>

                <div class="activity-item">

                    <div class="activity-icon">
                        <i class="bi bi-calendar-plus"></i>
                    </div>

                    <div class="activity-content">
                        <strong>Tiếp nhận đặt phòng</strong>
                        <small>Hoạt động mẫu - chưa có dữ liệu thật</small>
                    </div>

                </div>


                <div class="activity-item">

                    <div class="activity-icon">
                        <i class="bi bi-person-check"></i>
                    </div>

                    <div class="activity-content">
                        <strong>Khách nhận phòng</strong>
                        <small>Theo dõi quá trình check-in</small>
                    </div>

                </div>


                <div class="activity-item">

                    <div class="activity-icon">
                        <i class="bi bi-box-arrow-right"></i>
                    </div>

                    <div class="activity-content">
                        <strong>Khách trả phòng</strong>
                        <small>Theo dõi quá trình check-out</small>
                    </div>

                </div>


                <div class="activity-item">

                    <div class="activity-icon">
                        <i class="bi bi-cash-coin"></i>
                    </div>

                    <div class="activity-content">
                        <strong>Thanh toán tiền cọc</strong>
                        <small>Theo dõi giao dịch khách hàng</small>
                    </div>

                </div>

            </div>

        </div>


        <!-- TÌNH HÌNH CƠ SỞ -->

        <div class="dashboard-panel">

            <div class="panel-header">
                <h5>Tình hình các cơ sở lưu trú</h5>
            </div>

            <div class="property-grid">

                <div class="property-card">

                    <h6>Cơ sở 1</h6>

                    <div class="room-number">20</div>

                    <small>Tổng số phòng</small>

                    <div class="progress">
                        <div class="progress-bar"
                             style="width:60%">
                        </div>
                    </div>

                    <small>60% công suất minh họa</small>

                </div>


                <div class="property-card">

                    <h6>Cơ sở 2</h6>

                    <div class="room-number">18</div>

                    <small>Tổng số phòng</small>

                    <div class="progress">
                        <div class="progress-bar"
                             style="width:70%">
                        </div>
                    </div>

                    <small>70% công suất minh họa</small>

                </div>


                <div class="property-card">

                    <h6>Cơ sở 3</h6>

                    <div class="room-number">17</div>

                    <small>Tổng số phòng</small>

                    <div class="progress">
                        <div class="progress-bar"
                             style="width:50%">
                        </div>
                    </div>

                    <small>50% công suất minh họa</small>

                </div>

            </div>

        </div>

    `;

    // Khởi tạo biểu đồ sau khi tạo canvas
    initRevenueChart();

}


// ===============================
// BIỂU ĐỒ DOANH THU
// ===============================

function initRevenueChart() {

    const canvas = document.getElementById("revenueChart");

    if (!canvas) return;

    if (revenueChart) {
        revenueChart.destroy();
    }

    const ctx = canvas.getContext("2d");

    revenueChart = new Chart(ctx, {

        type: "bar",

        data: {

            labels: [
                "Tháng 1",
                "Tháng 2",
                "Tháng 3",
                "Tháng 4",
                "Tháng 5",
                "Tháng 6",
                "Tháng 7"
            ],

            datasets: [{

                label: "Doanh thu (triệu đồng)",

                data: [35, 48, 42, 65, 55, 80, 72],

                backgroundColor: "#4c91ce",

                borderRadius: 5,

                maxBarThickness: 38

            }]

        },

        options: {

            responsive: true,

            maintainAspectRatio: false,

            plugins: {

                legend: {
                    display: false
                }

            },

            scales: {

                y: {

                    beginAtZero: true,

                    grid: {
                        color: "#edf0f4"
                    },

                    ticks: {
                        font: {
                            size: 10
                        }
                    }

                },

                x: {

                    grid: {
                        display: false
                    },

                    ticks: {
                        font: {
                            size: 10
                        }
                    }

                }

            }

        }

    });

}
