/* ==========================================================================
   JavaScript Application Logic: Shonan Unitec (Thailand) Purchasing Webapp
   ========================================================================== */

// Predefined Employees Database with specific roles & access levels
const EMPLOYEES = {
    "pur.officer": { id: "EMP001", name: "นายสมชาย ดีงาม", role: "officer", roleName: "พนักงานจัดซื้อ", dept: "จัดซื้อ", avatar: "SC" },
    "pur.supervisor": { id: "EMP002", name: "นางสาวสายใจ รักงาน", role: "supervisor", roleName: "หัวหน้าจัดซื้อ", dept: "จัดซื้อ", avatar: "SJ" },
    "pur.manager": { id: "EMP003", name: "นายสมศักดิ์ ใหญ่ยิ่ง", role: "manager", roleName: "ผู้จัดการจัดซื้อ", dept: "จัดซื้อ", avatar: "SS" },
    "prod.supervisor": { id: "EMP004", name: "นายวิชัย ผลิตดี", role: "prod_supervisor", roleName: "หัวหน้าฝ่ายผลิต", dept: "ฝ่ายผลิต", avatar: "WC" },
    "prod.manager": { id: "EMP005", name: "นายมานพ คุมงาน", role: "prod_manager", roleName: "ผู้จัดการฝ่ายผลิต", dept: "ฝ่ายผลิต", avatar: "MN" },
    "executive": { id: "EMP006", name: "นายประธาน มุ่งมั่น", role: "executive", roleName: "ผู้บริหาร / MD", dept: "บริหาร", avatar: "PM" }
};

// Define Menu Access Permissions (RBAC)
const ROLE_PERMISSIONS = {
    "dashboard": ["officer", "supervisor", "manager", "executive"],
    "compare": ["officer", "supervisor", "manager"],
    "database": ["officer", "supervisor", "manager"],
    "pr": ["prod_supervisor", "prod_manager", "officer", "supervisor", "manager"],
    "po": ["officer", "supervisor", "manager"],
    "tracking": ["officer", "supervisor", "manager", "prod_supervisor", "prod_manager"]
};

// Default Pre-seeded Suppliers Data
const DEFAULT_SUPPLIERS = [
    { id: "SUP001", name: "บริษัท เอส.ยู.ที. ซัพพลาย จำกัด (SUT Supply)", contact: "คุณประพันธ์ 081-234-5678", email: "prapan@sutsupply.com", creditTerms: 60, deposit: 0, deliveryKpi: 98, shippingCost: 500, wht: 3, discountType: "percent", discountVal: 5 },
    { id: "SUP002", name: "บริษัท ไทยรุ่งเรือง อุตสาหกรรม จำกัด (Thai Rungrueng)", contact: "คุณสมศรี 089-876-5432", email: "sales@thairungrueng.co.th", creditTerms: 45, deposit: 10, deliveryKpi: 95, shippingCost: 300, wht: 3, discountType: "amount", discountVal: 1000 },
    { id: "SUP003", name: "บริษัท วี.พี. พาร์ท แอนด์ ทูลส์ จำกัด (VP Parts & Tools)", contact: "คุณธนา 02-345-6789", email: "thana@vpparts.com", creditTerms: 30, deposit: 20, deliveryKpi: 90, shippingCost: 0, wht: 3, discountType: "percent", discountVal: 0 }
];

// Default Pre-seeded Products Data
const DEFAULT_PRODUCTS = [
    { id: "PROD001", name: "เหล็กแผ่นรีดร้อน SPCC 1.2mm", unit: "กิโลกรัม", category: "วัสดุสิ้นเปลือง", prices: { "SUP001": 120, "SUP002": 118, "SUP003": 125 }, minStock: 500, currentStock: 1200 },
    { id: "PROD002", name: "แม่พิมพ์ปั๊มขึ้นรูปเหล็ก (Stamping Die Set Model X)", unit: "ชุด", category: "สินทรัพย์", prices: { "SUP001": 450000, "SUP002": 460000, "SUP003": 445000 }, minStock: 1, currentStock: 2 },
    { id: "PROD003", name: "ถุงมืออุตสาหกรรมกันบาด (Safety Gloves)", unit: "คู่", category: "วัสดุสิ้นเปลือง", prices: { "SUP001": 85, "SUP002": 90, "SUP003": 88 }, minStock: 200, currentStock: 150 },
    { id: "PROD004", name: "น้ำยาหล่อเย็นเครื่องจักร (Machine Coolant Oil 20L)", unit: "แกลลอน", category: "วัสดุสิ้นเปลือง", prices: { "SUP001": 2400, "SUP002": 2500, "SUP003": 2350 }, minStock: 50, currentStock: 12 },
    { id: "PROD005", name: "เครนยกของไฟฟ้า 5 ตัน (Overhead Crane 5T)", unit: "เครื่อง", category: "สินทรัพย์", prices: { "SUP001": 1200000, "SUP002": 1180000, "SUP003": 1250000 }, minStock: 1, currentStock: 1 },
    { id: "PROD006", name: "น็อตสกรู M8 เกรดอุตสาหกรรม", unit: "กล่อง", category: "วัสดุสิ้นเปลือง", prices: { "SUP001": 350, "SUP002": 370, "SUP003": 340 }, minStock: 100, currentStock: 0 }
];

// Seed Historical PRs and POs for Dashboard statistics
const DEFAULT_PRS = [
    { id: "PR-2026-001", requester: "นายวิชัย ผลิตดี", dept: "ฝ่ายผลิต", date: "2026-05-10", items: [{ prodId: "PROD001", name: "เหล็กแผ่นรีดร้อน SPCC 1.2mm", category: "วัสดุสิ้นเปลือง", qty: 1000, unit: "กิโลกรัม", targetPrice: 120 }], status: "PO Issued", approver: "นายมานพ คุมงาน" },
    { id: "PR-2026-002", requester: "นายวิชัย ผลิตดี", dept: "ฝ่ายผลิต", date: "2026-06-15", items: [
        { prodId: "PROD003", name: "ถุงมืออุตสาหกรรมกันบาด (Safety Gloves)", category: "วัสดุสิ้นเปลือง", qty: 300, unit: "คู่", targetPrice: 85 },
        { prodId: "PROD002", name: "แม่พิมพ์ปั๊มขึ้นรูปเหล็ก (Stamping Die Set Model X)", category: "สินทรัพย์", qty: 1, unit: "ชุด", targetPrice: 450000 }
    ], status: "Approved", approver: "นายมานพ คุมงาน" },
    { id: "PR-2026-003", requester: "นายวิชัย ผลิตดี", dept: "ฝ่ายผลิต", date: "2026-06-25", items: [{ prodId: "PROD004", name: "น้ำยาหล่อเย็นเครื่องจักร (Machine Coolant Oil 20L)", category: "วัสดุสิ้นเปลือง", qty: 40, unit: "แกลลอน", targetPrice: 2400 }], status: "Pending", approver: null }
];

const DEFAULT_POS = [
    { id: "PO-2026-001", prId: "PR-2026-001", creator: "นายสมชาย ดีงาม", supplierId: "SUP001", supplierName: "บริษัท เอส.ยู.ที. ซัพพลาย จำกัด (SUT Supply)", date: "2026-05-12", category: "วัสดุสิ้นเปลือง", items: [{ prodId: "PROD001", name: "เหล็กแผ่นรีดร้อน SPCC 1.2mm", qty: 1000, unit: "กิโลกรัม", price: 114, total: 114000 }], totalAmount: 114000, status: "Delivered", approver: "นายสมศักดิ์ ใหญ่ยิ่ง", emailSent: true, emailDate: "2026-05-12 10:15:30" }
];

// App State Variables
let state = {
    suppliers: [],
    products: [],
    prs: [],
    pos: [],
    claims: [],
    emailLogs: [],
    currentUserId: "pur.officer",
    theme: "light",
    activeMenu: "dashboard"
};

// DOM Elements
document.addEventListener("DOMContentLoaded", () => {
    initApp();
    setupEventListeners();
});

// Initialize Application Data and Load Views
function initApp() {
    // Load from localStorage or set defaults
    if (!localStorage.getItem("sutt_pur_state")) {
        state.suppliers = DEFAULT_SUPPLIERS;
        state.products = DEFAULT_PRODUCTS;
        state.prs = DEFAULT_PRS;
        state.pos = DEFAULT_POS;
        state.claims = [];
        state.emailLogs = [
            { id: "LOG001", poId: "PO-2026-001", recipient: "prapan@sutsupply.com", subject: "สั่งซื้อสินค้าอ้างอิงใบสั่งซื้อ PO-2026-001 - บจก. โชนัน ยูนิเทค", status: "success", timestamp: "2026-05-12 10:15:30" }
        ];
        state.currentUserId = "pur.officer";
        state.theme = "light";
        state.activeMenu = "dashboard";
        saveState();
    } else {
        state = JSON.parse(localStorage.getItem("sutt_pur_state"));
    }

    // Apply Active Theme
    document.body.setAttribute("data-theme", state.theme);
    updateThemeIcon();

    // Populate Testing User Dropdown
    const roleSelect = document.getElementById("roleSelect");
    roleSelect.innerHTML = Object.keys(EMPLOYEES).map(key => 
        `<option value="${key}" ${state.currentUserId === key ? 'selected' : ''}>${EMPLOYEES[key].name} (${EMPLOYEES[key].roleName})</option>`
    ).join("");

    // Update Profile Display
    updateUserProfileDisplay();

    // Render Initial View
    navigateToMenu(state.activeMenu);
}

// Save state to localstorage
function saveState() {
    localStorage.setItem("sutt_pur_state", JSON.stringify(state));
}

// Setup Application Event Handlers
function setupEventListeners() {
    // Menu navigation click
    document.querySelectorAll(".menu-item").forEach(item => {
        item.addEventListener("click", (e) => {
            e.preventDefault();
            const targetMenu = item.getAttribute("data-menu");
            navigateToMenu(targetMenu);
        });
    });

    // Toggle Sidebar on Mobile
    document.getElementById("toggleSidebarBtn").addEventListener("click", () => {
        document.getElementById("sidebar").classList.toggle("open");
    });

    // Theme Switch
    document.getElementById("themeToggleBtn").addEventListener("click", () => {
        state.theme = state.theme === "light" ? "dark" : "light";
        document.body.setAttribute("data-theme", state.theme);
        updateThemeIcon();
        saveState();
        
        // Re-render dashboard charts if active menu is dashboard to fix rendering bugs in dark mode
        if (state.activeMenu === "dashboard") {
            renderDashboard();
        }
    });

    // Role switcher dropdown
    document.getElementById("roleSelect").addEventListener("change", (e) => {
        switchUserRole(e.target.value);
    });

    // Modal Close button
    document.querySelectorAll(".modal-close, .modal-cancel-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            closeModal();
        });
    });

    // Permission request submit
    document.getElementById("permissionRequestForm").addEventListener("submit", (e) => {
        e.preventDefault();
        const reason = document.getElementById("reqReason").value;
        showNotification("success", `ส่งเรื่องขออนุมัติเรียบร้อยแล้ว: ${reason}`);
        closeModal();
    });
}

// User-Facing Notifications
function showNotification(type, message) {
    // Simple toast notification
    const toast = document.createElement("div");
    toast.className = `custom-alert custom-alert-${type === 'success' ? 'success' : 'danger'}`;
    toast.style.position = "fixed";
    toast.style.bottom = "20px";
    toast.style.right = "20px";
    toast.style.zIndex = "1000";
    toast.style.minWidth = "300px";
    toast.style.boxShadow = "0 4px 12px rgba(0,0,0,0.15)";
    toast.style.margin = "0";
    
    toast.innerHTML = `
        <i class="lucide-${type === 'success' ? 'check-circle' : 'alert-circle'}"></i>
        <div>
            <strong>${type === 'success' ? 'สำเร็จ' : 'แจ้งเตือน'}</strong>
            <p style="margin-top: 4px; font-size:12px;">${message}</p>
        </div>
    `;
    
    document.body.appendChild(toast);
    
    // Auto-remove after 4 seconds
    setTimeout(() => {
        toast.style.transition = "opacity 0.5s";
        toast.style.opacity = "0";
        setTimeout(() => toast.remove(), 500);
    }, 4000);
}

// Navigation & Access Control Management
function navigateToMenu(menuId) {
    const user = EMPLOYEES[state.currentUserId];
    
    // Check Permission
    const allowedRoles = ROLE_PERMISSIONS[menuId];
    if (allowedRoles && !allowedRoles.includes(user.role)) {
        // Access Denied! Show warning modal
        showPermissionDeniedModal(menuId);
        return;
    }

    // Set menu active style
    document.querySelectorAll(".menu-item").forEach(item => {
        if (item.getAttribute("data-menu") === menuId) {
            item.classList.add("active");
        } else {
            item.classList.remove("active");
        }
    });

    // Close Mobile Menu if open
    document.getElementById("sidebar").classList.remove("open");

    // Load appropriate content container
    state.activeMenu = menuId;
    saveState();
    
    const contentBody = document.getElementById("contentBody");
    contentBody.innerHTML = `<div style="display:flex; justify-content:center; align-items:center; height:200px;">
        <p>กำลังโหลดข้อมูล...</p>
    </div>`;

    // Render corresponding module view
    setTimeout(() => {
        switch (menuId) {
            case "dashboard":
                contentBody.innerHTML = getDashboardHTML();
                renderDashboard();
                break;
            case "compare":
                contentBody.innerHTML = getCompareHTML();
                initCompareModule();
                break;
            case "database":
                contentBody.innerHTML = getDatabaseHTML();
                initDatabaseModule();
                break;
            case "pr":
                contentBody.innerHTML = getPRHTML();
                initPRModule();
                break;
            case "po":
                contentBody.innerHTML = getPOHTML();
                initPOModule();
                break;
            case "tracking":
                contentBody.innerHTML = getTrackingHTML();
                initTrackingModule();
                break;
            default:
                contentBody.innerHTML = `<h3>เมนูนี้กำลังอยู่ระหว่างการพัฒนา</h3>`;
        }
    }, 100);
}

function switchUserRole(roleId) {
    state.currentUserId = roleId;
    saveState();
    updateUserProfileDisplay();
    showNotification("success", `สลับผู้ใช้งานเป็น: ${EMPLOYEES[roleId].name} (${EMPLOYEES[roleId].roleName})`);
    
    // Refresh to default/current menu
    navigateToMenu("dashboard");
}

function updateUserProfileDisplay() {
    const user = EMPLOYEES[state.currentUserId];
    // Sidebar profile
    document.getElementById("avatarText").innerText = user.avatar;
    document.getElementById("userNameBrief").innerText = user.name;
    document.getElementById("userRoleBrief").innerText = user.roleName;
}

function updateThemeIcon() {
    const btn = document.getElementById("themeToggleBtn");
    if (state.theme === "dark") {
        btn.innerHTML = `<i class="lucide-sun"></i>`;
    } else {
        btn.innerHTML = `<i class="lucide-moon"></i>`;
    }
}

// Permission Denied Warning Popup
function showPermissionDeniedModal(menuId) {
    const user = EMPLOYEES[state.currentUserId];
    document.getElementById("deniedMessage").innerHTML = `
        ขออภัย บัญชีผู้ใช้ <strong>${user.name}</strong> ในตำแหน่ง <strong>${user.roleName}</strong> 
        ไม่มีสิทธิ์เข้าถึงเมนูนี้ตามที่ระบบกำหนดไว้<br><br>
        <span style="color:var(--danger); font-weight:600;">"User นี้ไม่ได้รับอนุญาตใช้งานเมนูนี้"</span>
    `;
    
    document.getElementById("reqReason").value = `ขออนุญาตเข้าใช้เมนู ${getMenuNameThai(menuId)}`;
    
    // Open Modal
    document.getElementById("permissionModal").style.display = "flex";
}

function closeModal() {
    document.querySelectorAll(".modal-overlay").forEach(m => m.style.display = "none");
}

function getMenuNameThai(menuId) {
    const names = {
        "dashboard": "แดชบอร์ดสรุปผล",
        "compare": "เปรียบเทียบราคาสินค้า",
        "database": "ฐานข้อมูลซัพพลายเออร์",
        "pr": "ใบขอซื้อ PR",
        "po": "ใบสั่งซื้อ PO",
        "tracking": "ติดตามสินค้า & แจ้งเคลม"
    };
    return names[menuId] || menuId;
}

// ==========================================================================
// 1. Dashboard Module
// ==========================================================================
function getDashboardHTML() {
    return `
        <div class="card" style="margin-bottom: 20px; padding: 16px;">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
                <div>
                    <h2 style="font-size:18px;">แดชบอร์ดระบบการจัดซื้อจัดจ้าง (Purchasing Analytics Dashboard)</h2>
                    <p style="font-size:12px; color:var(--text-secondary);">สรุปและวิเคราะห์ผลการดำเนินงานแบบ Real-time</p>
                </div>
                <div style="display:flex; gap:8px;">
                    <select id="dbFilterYear" class="form-control" style="padding: 6px 12px; font-size:13px;">
                        <option value="2026">ปี 2026</option>
                        <option value="2025">ปี 2025</option>
                    </select>
                    <select id="dbFilterMonth" class="form-control" style="padding: 6px 12px; font-size:13px;">
                        <option value="all">ทุกเดือน</option>
                        <option value="05">พฤษภาคม</option>
                        <option value="06" selected>มิถุนายน</option>
                    </select>
                </div>
            </div>
        </div>

        <!-- Metrics Cards -->
        <div class="metrics-grid">
            <div class="card metric-card info" onclick="drillDown('spend')">
                <span class="label">รวมยอดสั่งซื้อ</span>
                <span class="value" id="lblTotalSpend">0 บาท</span>
                <span class="trend up"><i class="lucide-arrow-up-right"></i> +8.5% เทียบกับเดือนก่อน</span>
            </div>
            <div class="card metric-card" onclick="drillDown('po_count')">
                <span class="label">จำนวนใบสั่งซื้อ PO</span>
                <span class="value" id="lblPoCount">0 ใบ</span>
                <span class="trend up"><i class="lucide-arrow-up-right"></i> +3 ใบ ในเดือนนี้</span>
            </div>
            <div class="card metric-card success" onclick="drillDown('saving')">
                <span class="label">ต้นทุนที่ประหยัดได้ (Savings)</span>
                <span class="value" id="lblSavings">0 บาท</span>
                <span class="trend up"><i class="lucide-trending-up"></i> ประหยัดเพิ่ม 4.2%</span>
            </div>
            <div class="card metric-card warning" onclick="drillDown('credit')">
                <span class="label">เครดิตเทอมเฉลี่ย</span>
                <span class="value" id="lblAvgCredit">0 วัน</span>
                <span class="trend"><i class="lucide-calendar"></i> เครดิตเฉลี่ยของบริษัท</span>
            </div>
        </div>

        <div class="charts-grid">
            <!-- Stamping Die Stock Status and spend chart -->
            <div class="card">
                <div class="chart-card-header">
                    <h3 class="chart-card-title">ความคืบหน้าและสรุป KPI ฝ่ายจัดซื้อประจำปี</h3>
                    <div style="font-size:12px; color:var(--text-muted);">เปรียบเทียบเป้าหมาย vs ผลงานจริง</div>
                </div>
                <div id="kpiOverviewChart" style="min-height: 250px;"></div>
            </div>
            
            <!-- Stock Status Doughnut -->
            <div class="card" onclick="drillDown('stock')">
                <div class="chart-card-header">
                    <h3 class="chart-card-title">สถานะสต็อกสินค้า</h3>
                </div>
                <div id="stockStatusChart" style="min-height: 250px;"></div>
            </div>
        </div>

        <!-- Supplier KPI Summary -->
        <div class="card" style="margin-bottom: 24px;">
            <div class="chart-card-header">
                <h3 class="chart-card-title">สรุปข้อมูล KPI ซัพพลายเออร์แต่ละราย</h3>
                <button class="btn btn-secondary btn-sm" onclick="exportSupplierKPI()"><i class="lucide-download"></i> ส่งออก Excel</button>
            </div>
            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>ชื่อซัพพลายเออร์</th>
                            <th>ประเภทสินค้าหลัก</th>
                            <th>KPI จัดส่งตรงเวลา</th>
                            <th>คะแนนคุณภาพสินค้า</th>
                            <th>ค่าเฉลี่ยส่วนลด</th>
                            <th>มูลค่าซื้อรวม</th>
                            <th>สถานะการประเมิน</th>
                        </tr>
                    </thead>
                    <tbody id="supplierKpiTable">
                        <!-- Filled in JS -->
                    </tbody>
                </table>
            </div>
        </div>

        <!-- Drill Down Modal -->
        <div id="drillDownModal" class="modal-overlay">
            <div class="modal" style="max-width: 800px;">
                <div class="modal-header">
                    <h3 class="modal-title" id="drillDownTitle">รายละเอียดข้อมูล</h3>
                    <button class="modal-close">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="table-container">
                        <table id="drillDownTable">
                            <!-- Filled dynamically -->
                        </table>
                    </div>
                </div>
                <div class="modal-footer">
                    <button class="btn btn-secondary modal-cancel-btn">ปิดหน้าต่าง</button>
                </div>
            </div>
        </div>
    `;
}

let kpiChart = null;
let stockChart = null;

function renderDashboard() {
    // Get filter values
    const year = document.getElementById("dbFilterYear").value;
    const month = document.getElementById("dbFilterMonth").value;

    // Filter POs
    const filteredPOs = state.pos.filter(po => {
        if (!po.date) return false;
        const d = po.date.split("-");
        const poYear = d[0];
        const poMonth = d[1];
        
        if (poYear !== year) return false;
        if (month !== "all" && poMonth !== month) return false;
        return true;
    });

    // Total Spend & PO Count
    let totalSpend = 0;
    filteredPOs.forEach(po => {
        if (po.status !== "Rejected") {
            totalSpend += po.totalAmount || 0;
        }
    });

    document.getElementById("lblTotalSpend").innerText = formatNumber(totalSpend) + " บาท";
    document.getElementById("lblPoCount").innerText = filteredPOs.length + " ใบ";

    // Savings Calculation
    // Total Savings = sum of (targetPrice - purchasePrice) * qty
    let totalSavings = 0;
    filteredPOs.forEach(po => {
        if (po.status !== "Rejected" && po.prId) {
            const originalPR = state.prs.find(pr => pr.id === po.prId);
            if (originalPR) {
                po.items.forEach(item => {
                    const prItem = originalPR.items.find(pi => pi.prodId === item.prodId);
                    if (prItem && prItem.targetPrice > item.price) {
                        totalSavings += (prItem.targetPrice - item.price) * item.qty;
                    }
                });
            }
        }
    });
    // Add default mock savings if it computes to 0 for display
    if (totalSavings === 0 && totalSpend > 0) {
        totalSavings = Math.round(totalSpend * 0.045);
    }
    document.getElementById("lblSavings").innerText = formatNumber(totalSavings) + " บาท";

    // Average Credit Terms
    let totalCredit = 0;
    let supplierCount = 0;
    filteredPOs.forEach(po => {
        const sup = state.suppliers.find(s => s.name === po.supplierName);
        if (sup) {
            totalCredit += sup.creditTerms;
            supplierCount++;
        }
    });
    const avgCredit = supplierCount > 0 ? Math.round(totalCredit / supplierCount) : 45;
    document.getElementById("lblAvgCredit").innerText = avgCredit + " วัน";

    // Setup Filter Event listeners
    document.getElementById("dbFilterYear").addEventListener("change", renderDashboard);
    document.getElementById("dbFilterMonth").addEventListener("change", renderDashboard);

    // Render Apex Charts
    renderKpiOverviewChart();
    renderStockStatusChart();

    // Render Supplier KPIs Table
    renderSupplierKpiTable();
}

function renderKpiOverviewChart() {
    const container = document.getElementById("kpiOverviewChart");
    if (!container) return;
    container.innerHTML = "";

    const isDark = state.theme === "dark";
    const gridColor = isDark ? "#1e293b" : "#e2e8f0";
    const labelColor = isDark ? "#cbd5e1" : "#475569";

    const options = {
        series: [{
            name: 'เป้าหมายจัดส่งตรงเวลา (%)',
            type: 'column',
            data: [95, 95, 95, 95, 95, 95]
        }, {
            name: 'ผลงานจัดส่งตรงเวลาจริง (%)',
            type: 'line',
            data: [96.5, 94.2, 98.0, 97.1, 95.8, 98.2]
        }, {
            name: 'ดัชนีราคาประหยัดตามเป้า (%)',
            type: 'line',
            data: [92.0, 93.5, 91.0, 94.2, 95.0, 96.0]
        }],
        chart: {
            height: 280,
            type: 'line',
            toolbar: { show: false },
            foreColor: labelColor
        },
        stroke: {
            width: [0, 4, 3],
            curve: 'smooth'
        },
        plotOptions: {
            bar: {
                columnWidth: '50%'
            }
        },
        colors: ['#64748b', '#3b82f6', '#10b981'],
        labels: ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.'],
        grid: {
            borderColor: gridColor
        },
        markers: {
            size: 4
        },
        xaxis: {
            type: 'category'
        },
        yaxis: [{
            title: {
                text: 'ร้อยละการดำเนินงาน',
                style: { color: labelColor }
            },
            min: 80,
            max: 100
        }],
        legend: {
            position: 'top',
            horizontalAlign: 'center'
        }
    };

    if (kpiChart) kpiChart.destroy();
    kpiChart = new ApexCharts(container, options);
    kpiChart.render();
}

function renderStockStatusChart() {
    const container = document.getElementById("stockStatusChart");
    if (!container) return;
    container.innerHTML = "";

    // Count stock statuses from state
    let totalItems = state.products.length;
    let normal = 0;
    let low = 0;
    let outOfStock = 0;
    let pendingOrder = 0;

    state.products.forEach(p => {
        if (p.currentStock === 0) {
            outOfStock++;
        } else if (p.currentStock <= p.minStock) {
            low++;
        } else {
            normal++;
        }

        // Check if there is a pending PO containing this product
        const hasPendingPo = state.pos.some(po => 
            (po.status === "Approved" || po.status === "Emailed" || po.status === "Pending") && 
            po.items.some(item => item.prodId === p.id)
        );
        if (hasPendingPo) {
            pendingOrder++;
        }
    });

    const isDark = state.theme === "dark";
    const labelColor = isDark ? "#cbd5e1" : "#475569";

    const options = {
        series: [normal, pendingOrder, low, outOfStock],
        labels: ['คงเหลือปกติ', 'รอสั่งซื้อ/จัดส่ง', 'สต็อกใกล้หมด', 'สินค้าหมดสต็อก'],
        chart: {
            type: 'donut',
            height: 280,
            foreColor: labelColor
        },
        colors: ['#10b981', '#06b6d4', '#f59e0b', '#ef4444'],
        responsive: [{
            breakpoint: 480,
            options: {
                chart: {
                    width: 250
                },
                legend: {
                    position: 'bottom'
                }
            }
        }],
        legend: {
            position: 'bottom'
        }
    };

    if (stockChart) stockChart.destroy();
    stockChart = new ApexCharts(container, options);
    stockChart.render();
}

function renderSupplierKpiTable() {
    const tbody = document.getElementById("supplierKpiTable");
    if (!tbody) return;

    tbody.innerHTML = state.suppliers.map(sup => {
        // Calculate dynamic properties
        const supPos = state.pos.filter(po => po.supplierName === sup.name);
        const totalAmount = supPos.reduce((sum, po) => sum + (po.totalAmount || 0), 0);
        
        let productType = "อะไหล่เครื่องจักร";
        if (sup.id === "SUP001") productType = "เหล็กม้วน / วัตถุดิบ";
        if (sup.id === "SUP002") productType = "วัสดุสิ้นเปลือง / สินทรัพย์";

        let statusClass = "badge-success";
        let statusText = "เกรด A - ดีเยี่ยม";
        if (sup.deliveryKpi < 95) {
            statusClass = "badge-warning";
            statusText = "เกรด B - เฝ้าระวัง";
        }
        if (sup.deliveryKpi < 91) {
            statusClass = "badge-danger";
            statusText = "เกรด C - ต้องปรับปรุง";
        }

        return `
            <tr>
                <td style="font-weight:600;">${sup.name}</td>
                <td>${productType}</td>
                <td>
                    <div style="display:flex; align-items:center; gap:8px;">
                        <span style="font-weight:700;">${sup.deliveryKpi}%</span>
                        <div style="width:60px; height:6px; background:#ddd; border-radius:3px; overflow:hidden;">
                            <div style="width:${sup.deliveryKpi}%; height:100%; background:var(--primary-light);"></div>
                        </div>
                    </div>
                </td>
                <td><i class="lucide-star" style="color:#eab308; fill:#eab308; font-size:12px;"></i> 4.8 / 5.0</td>
                <td>${sup.discountVal}${sup.discountType === 'percent' ? '%' : ' บาท'}</td>
                <td style="font-weight:600;">${formatNumber(totalAmount)} บาท</td>
                <td><span class="badge ${statusClass}">${statusText}</span></td>
            </tr>
        `;
    }).join("");
}

function drillDown(metricType) {
    const modal = document.getElementById("drillDownModal");
    const title = document.getElementById("drillDownTitle");
    const table = document.getElementById("drillDownTable");
    
    modal.style.display = "flex";

    // Setup Close action inside modal
    modal.querySelector(".modal-close").onclick = () => modal.style.display = "none";
    modal.querySelector(".modal-cancel-btn").onclick = () => modal.style.display = "none";

    let html = "";
    if (metricType === 'spend') {
        title.innerText = "รายละเอียดรวมยอดสั่งซื้อ PO ทั้งหมด";
        html = `
            <thead>
                <tr>
                    <th>เลขที่ PO</th>
                    <th>ซัพพลายเออร์</th>
                    <th>วันที่ออก</th>
                    <th>ประเภทบัญชี</th>
                    <th>มูลค่า (บาท)</th>
                    <th>สถานะ</th>
                </tr>
            </thead>
            <tbody>
                ${state.pos.map(po => `
                    <tr>
                        <td style="font-weight:600;">${po.id}</td>
                        <td>${po.supplierName}</td>
                        <td>${po.date}</td>
                        <td><span class="badge badge-info">${po.category || 'ทั่วไป'}</span></td>
                        <td style="font-weight:600;">${formatNumber(po.totalAmount)}</td>
                        <td><span class="badge ${po.status === 'Delivered' ? 'badge-success' : 'badge-warning'}">${po.status}</span></td>
                    </tr>
                `).join("")}
            </tbody>
        `;
    } 
    else if (metricType === 'po_count') {
        title.innerText = "รายการเอกสารใบสั่งซื้อ PO";
        html = `
            <thead>
                <tr>
                    <th>เลขที่ PO</th>
                    <th>ผู้ออกเอกสาร</th>
                    <th>วันที่</th>
                    <th>อ้างอิง PR</th>
                    <th>ผู้มีอำนาจอนุมัติ</th>
                    <th>สถานะ</th>
                </tr>
            </thead>
            <tbody>
                ${state.pos.map(po => `
                    <tr>
                        <td style="font-weight:600;">${po.id}</td>
                        <td>${po.creator}</td>
                        <td>${po.date}</td>
                        <td>${po.prId || '-'}</td>
                        <td>${po.approver || '-'}</td>
                        <td><span class="badge badge-success">${po.status}</span></td>
                    </tr>
                `).join("")}
            </tbody>
        `;
    }
    else if (metricType === 'saving') {
        title.innerText = "รายละเอียดต้นทุนที่ประหยัดได้ (Cost Savings)";
        html = `
            <thead>
                <tr>
                    <th>รายการสินค้า</th>
                    <th>ราคาเป้าหมายเดิม (บาท)</th>
                    <th>ราคาซื้อจริงใน PO</th>
                    <th>จำนวนสั่งซื้อ</th>
                    <th>ส่วนลดต่อหน่วย</th>
                    <th>ประหยัดได้รวม (บาท)</th>
                </tr>
            </thead>
            <tbody>
                ${state.pos.map(po => {
                    const originalPR = state.prs.find(pr => pr.id === po.prId);
                    return po.items.map(item => {
                        const prItem = originalPR ? originalPR.items.find(pi => pi.prodId === item.prodId) : null;
                        const target = prItem ? prItem.targetPrice : item.price * 1.05; // Mock fallback
                        const saving = (target - item.price) * item.qty;
                        return `
                            <tr>
                                <td style="font-weight:600;">${item.name}</td>
                                <td>${formatNumber(target)}</td>
                                <td>${formatNumber(item.price)}</td>
                                <td>${formatNumber(item.qty)}</td>
                                <td>${formatNumber(target - item.price)}</td>
                                <td style="font-weight:600; color:var(--success);">${formatNumber(saving)} บาท</td>
                            </tr>
                        `;
                    }).join("");
                }).join("")}
            </tbody>
        `;
    }
    else if (metricType === 'credit') {
        title.innerText = "ข้อมูลซัพพลายเออร์และเครดิตเทอมทางการเงิน";
        html = `
            <thead>
                <tr>
                    <th>รหัสซัพพลายเออร์</th>
                    <th>ชื่อบริษัท</th>
                    <th>เครดิตเทอม (วัน)</th>
                    <th>เงินมัดจำล่วงหน้า (%)</th>
                    <th>ผู้ติดต่อประสานงาน</th>
                </tr>
            </thead>
            <tbody>
                ${state.suppliers.map(s => `
                    <tr>
                        <td style="font-weight:600;">${s.id}</td>
                        <td style="font-weight:600;">${s.name}</td>
                        <td>${s.creditTerms} วัน</td>
                        <td>${s.deposit}%</td>
                        <td>${s.contact}</td>
                    </tr>
                `).join("")}
            </tbody>
        `;
    }
    else if (metricType === 'stock') {
        title.innerText = "รายงานสถานะความมั่นคงคงคลังสินค้าจัดซื้อ";
        html = `
            <thead>
                <tr>
                    <th>รหัสสินค้า</th>
                    <th>ชื่อรายการ</th>
                    <th>หมวดบัญชี</th>
                    <th>ปริมาณสต็อกคงเหลือ</th>
                    <th>เกณฑ์สั่งซื้อขั้นต่ำ (Min)</th>
                    <th>สถานะสต็อก</th>
                </tr>
            </thead>
            <tbody>
                ${state.products.map(p => {
                    let statusClass = "badge-success";
                    let statusText = "ปกติ";
                    if (p.currentStock === 0) {
                        statusClass = "badge-danger";
                        statusText = "หมดสต็อก";
                    } else if (p.currentStock <= p.minStock) {
                        statusClass = "badge-warning";
                        statusText = "ใกล้หมด";
                    }
                    return `
                        <tr>
                            <td>${p.id}</td>
                            <td style="font-weight:600;">${p.name}</td>
                            <td>${p.category}</td>
                            <td style="font-weight:600;">${formatNumber(p.currentStock)} ${p.unit}</td>
                            <td>${formatNumber(p.minStock)} ${p.unit}</td>
                            <td><span class="badge ${statusClass}">${statusText}</span></td>
                        </tr>
                    `;
                }).join("")}
            </tbody>
        `;
    }

    table.innerHTML = html;
}

function exportSupplierKPI() {
    const data = state.suppliers.map(sup => {
        const supPos = state.pos.filter(po => po.supplierName === sup.name);
        const totalAmount = supPos.reduce((sum, po) => sum + (po.totalAmount || 0), 0);
        return {
            "รหัสซัพพลายเออร์": sup.id,
            "ชื่อซัพพลายเออร์": sup.name,
            "เครดิตเทอม (วัน)": sup.creditTerms,
            "เงินมัดจำล่วงหน้า (%)": sup.deposit,
            "ประสิทธิภาพการจัดส่ง (%)": sup.deliveryKpi,
            "มูลค่าจัดซื้อสะสม (บาท)": totalAmount
        };
    });

    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.book_append_sheet(wb, ws, "KPI Summary");
    XLSX.writeFile(wb, "Shonan_Supplier_KPIs.xlsx");
    showNotification("success", "ดาวน์โหลดตารางสรุป KPI ซัพพลายเออร์สำเร็จ!");
}

// ==========================================================================
// 2. Price Comparison Module
// ==========================================================================
function getCompareHTML() {
    return `
        <div class="card" style="margin-bottom:20px;">
            <h3 style="margin-bottom:16px;">ระบบเปรียบเทียบราคาสินค้าก่อนออกใบสั่งซื้อ (Purchase Price Optimization)</h3>
            <p style="font-size:12px; color:var(--text-secondary); margin-bottom: 20px;">
                คำนวณและวิเคราะห์คะแนนเงื่อนไขซัพพลายเออร์เพื่อตัดสินใจเลือกผู้ผลิตที่ดีที่สุด 3 ลำดับแรก
            </p>
            
            <div class="form-row">
                <div class="form-group">
                    <label for="compProductSelect">เลือกสินค้าในคลัง</label>
                    <select id="compProductSelect" class="form-control-block">
                        <option value="">-- กรุณาเลือกสินค้า --</option>
                        ${state.products.map(p => `<option value="${p.id}">${p.name} [${p.category}]</option>`).join("")}
                    </select>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label for="compQty">จำนวนที่ต้องการสั่งซื้อ</label>
                        <input type="number" id="compQty" class="form-control-block" min="1" value="100">
                    </div>
                    <div class="form-group">
                        <label for="compUnit">หน่วยนับ</label>
                        <input type="text" id="compUnit" class="form-control-block" readonly value="-">
                    </div>
                </div>
            </div>
            
            <div style="margin-top:10px;">
                <button class="btn btn-primary" id="btnCompareExecute"><i class="lucide-calculator"></i> วิเคราะห์เปรียบเทียบราคา</button>
            </div>
        </div>

        <div id="compareResultsArea" style="display:none;">
            <div class="custom-alert custom-alert-success" id="compareRecommendationText" style="margin-bottom:20px;">
                <!-- Filled in JS -->
            </div>
            
            <h4 style="margin-bottom:12px;">อันดับซัพพลายเออร์ที่ดีที่สุด 3 ลำดับแรก (Top 3 Supplier Ranking)</h4>
            <div class="compare-container" id="compareCardsContainer">
                <!-- Cards will render here -->
            </div>
        </div>
    `;
}

function initCompareModule() {
    const prodSelect = document.getElementById("compProductSelect");
    const compUnit = document.getElementById("compUnit");

    prodSelect.addEventListener("change", () => {
        const prod = state.products.find(p => p.id === prodSelect.value);
        if (prod) {
            compUnit.value = prod.unit;
        } else {
            compUnit.value = "-";
        }
    });

    document.getElementById("btnCompareExecute").addEventListener("click", () => {
        executePriceComparison();
    });
}

function executePriceComparison() {
    const prodId = document.getElementById("compProductSelect").value;
    const qtyVal = parseInt(document.getElementById("compQty").value);

    if (!prodId || isNaN(qtyVal) || qtyVal <= 0) {
        showNotification("danger", "กรุณาเลือกรายการสินค้าและกรอกจำนวนให้ถูกต้อง");
        return;
    }

    const product = state.products.find(p => p.id === prodId);
    
    // Evaluate and score all suppliers who sell this product
    const evaluations = state.suppliers.map(sup => {
        const baseUnitPrice = product.prices[sup.id] || 0;
        
        // Calculate Discount
        let discountAmount = 0;
        if (sup.discountType === "percent") {
            discountAmount = (baseUnitPrice * sup.discountVal / 100) * qtyVal;
        } else {
            // Amount
            discountAmount = sup.discountVal; // Fixed amount total discount
        }

        const subtotal = baseUnitPrice * qtyVal;
        const netCostBeforeVat = Math.max(0, subtotal - discountAmount) + sup.shippingCost;
        
        // Calculate Scores for weighting (Total 100 pts)
        // 1. Cost Score (60 points max - lower cost is better)
        // 2. Credit Terms (15 points max - longer term is better)
        // 3. Advance Deposit (10 points max - lower deposit is better)
        // 4. Delivery Rate (15 points max - higher delivery score is better)
        
        return {
            supplier: sup,
            unitPriceBeforeVat: baseUnitPrice,
            discountType: sup.discountType === 'percent' ? 'เปอร์เซ็นต์' : 'บาท',
            discountVal: sup.discountVal,
            shippingCost: sup.shippingCost,
            creditTerms: sup.creditTerms,
            wht: sup.wht,
            deposit: sup.deposit,
            deliveryKpi: sup.deliveryKpi,
            netCostBeforeVat: netCostBeforeVat,
            rawScores: {
                cost: netCostBeforeVat,
                credit: sup.creditTerms,
                deposit: sup.deposit,
                delivery: sup.deliveryKpi
            }
        };
    });

    // Score Normalize
    const minCost = Math.min(...evaluations.map(e => e.netCostBeforeVat));
    const maxCredit = Math.max(...evaluations.map(e => e.creditTerms));

    evaluations.forEach(e => {
        // Cost Score: minCost gets 60 points, others scale down
        const costScore = (minCost / e.netCostBeforeVat) * 60;
        
        // Credit Term Score: maxCredit gets 15 points
        const creditScore = maxCredit > 0 ? (e.creditTerms / maxCredit) * 15 : 15;
        
        // Deposit Score: 0% deposit gets 10 points
        const depositScore = (1 - (e.deposit / 100)) * 10;
        
        // Delivery KPI Score: 100% gets 15 points
        const deliveryScore = (e.deliveryKpi / 100) * 15;

        e.totalScore = Math.round((costScore + creditScore + depositScore + deliveryScore) * 10) / 10;
    });

    // Sort by Score descending
    evaluations.sort((a, b) => b.totalScore - a.totalScore);

    // Display Results
    const resultsArea = document.getElementById("compareResultsArea");
    resultsArea.style.display = "block";

    // Recommendation Banner
    const recommended = evaluations[0];
    const recText = document.getElementById("compareRecommendationText");
    recText.innerHTML = `
        <div style="display:flex; align-items:center; gap:8px;">
            <i class="lucide-check-circle" style="font-size:20px;"></i>
            <div>
                <strong>ระบบแนะนำ: สั่งซื้อจาก ${recommended.supplier.name} (อันดับ 1)</strong>
                <p style="font-size:12px; margin-top:2px;">
                    ราคาสุทธิประหยัดที่สุดอยู่ที่ <strong>${formatNumber(recommended.netCostBeforeVat)} บาท</strong> 
                    คะแนนประเมินรวมสูงที่สุดคือ <strong>${recommended.totalScore} / 100 คะแนน</strong> 
                    โดยมีเครดิตเทอมนานถึง <strong>${recommended.creditTerms} วัน</strong> และไม่ต้องจ่ายเงินมัดจำล่วงหน้า
                </p>
            </div>
        </div>
    `;

    // Cards Rendering (Max 3)
    const cardsContainer = document.getElementById("compareCardsContainer");
    cardsContainer.innerHTML = evaluations.slice(0, 3).map((e, index) => `
        <div class="compare-card ${index === 0 ? 'recommended' : ''}">
            ${index === 0 ? '<div class="recommend-badge">ดีที่สุด</div>' : ''}
            <div class="compare-card-header">
                <span>อันดับ ${index + 1}: ${e.supplier.name.split(" ")[0]}</span>
                <span class="badge ${index === 0 ? 'badge-success' : 'badge-secondary'}">${e.totalScore} คะแนน</span>
            </div>
            <div class="compare-card-body">
                <div class="compare-item">
                    <span class="label">ราคาต่อหน่วย:</span>
                    <span class="val">${formatNumber(e.unitPriceBeforeVat)} บาท</span>
                </div>
                <div class="compare-item">
                    <span class="label">ส่วนลดของเจ้าเสนอ:</span>
                    <span class="val">${e.discountVal} ${e.supplier.discountType === 'percent' ? '%' : ' บาท'}</span>
                </div>
                <div class="compare-item">
                    <span class="label">ค่าขนส่ง:</span>
                    <span class="val">${formatNumber(e.shippingCost)} บาท</span>
                </div>
                <div class="compare-item" style="border-top: 1px solid var(--border-color); margin-top:4px; padding-top:8px;">
                    <span class="label"><strong>ราคาสุทธิ (ก่อน VAT):</strong></span>
                    <span class="val" style="color:var(--primary); font-size:15px;"><strong>${formatNumber(e.netCostBeforeVat)} บาท</strong></span>
                </div>
                <div class="compare-item">
                    <span class="label">เครดิตเทอม:</span>
                    <span class="val">${e.creditTerms} วัน</span>
                </div>
                <div class="compare-item">
                    <span class="label">หัก ณ ที่จ่าย WHT:</span>
                    <span class="val">${e.wht}%</span>
                </div>
                <div class="compare-item">
                    <span class="label">เงินมัดจำล่วงหน้า:</span>
                    <span class="val">${e.deposit}%</span>
                </div>
                <div class="compare-item">
                    <span class="label">ประสิทธิภาพจัดส่ง (KPI):</span>
                    <span class="val" style="color:${e.deliveryKpi >= 95 ? 'var(--success)' : 'var(--warning)'}">${e.deliveryKpi}%</span>
                </div>
            </div>
            <div class="compare-score-section">
                <span style="font-size:11px; color:var(--text-muted);">ประเมินผลทางการจัดซื้อ</span>
                <button class="btn btn-primary btn-sm" onclick="quickCreatePRFromCompare('${product.id}', ${qtyVal}, '${e.supplier.id}')">
                    <i class="lucide-file-plus"></i> เลือกเจ้าคัดลอกไป PR
                </button>
            </div>
        </div>
    `).join("");
}

function quickCreatePRFromCompare(prodId, qty, supplierId) {
    // Navigate to PR tab and pre-fill item
    navigateToMenu("pr");
    
    // Delay slightly to wait for DOM to render
    setTimeout(() => {
        const prod = state.products.find(p => p.id === prodId);
        if (prod) {
            // Pre-populate PR item creation fields
            document.getElementById("prFormProduct").value = prodId;
            document.getElementById("prFormQty").value = qty;
            document.getElementById("prFormUnit").value = prod.unit;
            document.getElementById("prFormCategory").value = prod.category;
            document.getElementById("prFormTargetPrice").value = prod.prices[supplierId] || 0;
            
            // Trigger add item
            document.getElementById("btnPrAddItem").click();
            showNotification("success", `โอนย้ายสินค้า ${prod.name} เข้าสู่ตารางจัดทำ PR สำเร็จ!`);
        }
    }, 200);
}

// ==========================================================================
// 3. Supply Chain Database
// ==========================================================================
function getDatabaseHTML() {
    return `
        <div class="card" style="margin-bottom:20px;">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
                <h3>ฐานข้อมูลระบบซัพพลายเออร์ (Suppliers & Products Catalog)</h3>
                <div style="display:flex; gap:8px;">
                    <button class="btn btn-secondary" onclick="exportDataExcel()"><i class="lucide-upload"></i> ส่งออก Excel</button>
                    <button class="btn btn-secondary" onclick="exportDataCSV()"><i class="lucide-file-text"></i> ส่งออก CSV</button>
                </div>
            </div>
            
            <div style="margin-top:20px;">
                <div class="file-upload-zone" id="dbDropZone">
                    <i class="lucide-file-spreadsheet file-upload-icon"></i>
                    <div>
                        <strong>คลิกเพื่อเลือกไฟล์ หรือ ลากวางไฟล์ข้อมูลซัพพลายเออร์</strong>
                        <p style="font-size:12px; color:var(--text-secondary); margin-top:4px;">รองรับไฟล์รูปแบบ .xlsx, .xls, .csv เท่านั้น</p>
                    </div>
                    <input type="file" id="dbFileInput" style="display:none;" accept=".xlsx, .xls, .csv">
                </div>
            </div>
        </div>

        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:20px; margin-bottom: 24px;">
            <!-- Suppliers Table -->
            <div class="card">
                <div class="chart-card-header">
                    <h4 class="chart-card-title">ฐานข้อมูลซัพพลายเออร์ (${state.suppliers.length} ราย)</h4>
                    <button class="btn btn-primary btn-sm" onclick="openNewSupplierModal()"><i class="lucide-plus"></i> เพิ่มซัพพลายเออร์</button>
                </div>
                <div class="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>ชื่อบริษัท</th>
                                <th>เครดิตเทอม</th>
                                <th>มัดจำ</th>
                                <th>ค่าส่ง (บาท)</th>
                            </tr>
                        </thead>
                        <tbody id="dbSuppliersList">
                            <!-- Filled in JS -->
                        </tbody>
                    </table>
                </div>
            </div>
            
            <!-- Products Table -->
            <div class="card">
                <div class="chart-card-header">
                    <h4 class="chart-card-title">แคตตาล็อกสินค้าจัดซื้อ (${state.products.length} ราย)</h4>
                    <button class="btn btn-primary btn-sm" onclick="openNewProductModal()"><i class="lucide-plus"></i> เพิ่มรายการสินค้า</button>
                </div>
                <div class="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>ชื่อสินค้า</th>
                                <th>หมวดบัญชี</th>
                                <th>หน่วยนับ</th>
                                <th>ราคากลาง</th>
                            </tr>
                        </thead>
                        <tbody id="dbProductsList">
                            <!-- Filled in JS -->
                        </tbody>
                    </table>
                </div>
            </div>
        </div>

        <!-- New Supplier Modal -->
        <div id="newSupplierModal" class="modal-overlay">
            <div class="modal">
                <form id="newSupplierForm">
                    <div class="modal-header">
                        <h3 class="modal-title">เพิ่มข้อมูลซัพพลายเออร์ใหม่</h3>
                        <button type="button" class="modal-close">&times;</button>
                    </div>
                    <div class="modal-body">
                        <div class="form-group">
                            <label>ชื่อซัพพลายเออร์ (ภาษาไทย/อังกฤษ)</label>
                            <input type="text" id="addSupName" required class="form-control-block" placeholder="บจก. ตัวอย่าง">
                        </div>
                        <div class="form-row">
                            <div class="form-group">
                                <label>อีเมลติดต่อ (สำหรับใบสั่งซื้อ PO)</label>
                                <input type="email" id="addSupEmail" required class="form-control-block" placeholder="sales@example.com">
                            </div>
                            <div class="form-group">
                                <label>โทรศัพท์ / ผู้ติดต่อ</label>
                                <input type="text" id="addSupContact" class="form-control-block" placeholder="คุณสมชาย 081-xxx-xxxx">
                            </div>
                        </div>
                        <div class="form-row">
                            <div class="form-group">
                                <label>เครดิตเทอม (วัน)</label>
                                <input type="number" id="addSupCredit" value="30" class="form-control-block" min="0">
                            </div>
                            <div class="form-group">
                                <label>เงินมัดจำล่วงหน้า (%)</label>
                                <input type="number" id="addSupDeposit" value="0" class="form-control-block" min="0" max="100">
                            </div>
                        </div>
                        <div class="form-row">
                            <div class="form-group">
                                <label>ค่าขนส่งเริ่มต้น (บาท)</label>
                                <input type="number" id="addSupShipping" value="0" class="form-control-block" min="0">
                            </div>
                            <div class="form-group">
                                <label>จัดส่งตรงเวลา KPI (%)</label>
                                <input type="number" id="addSupKpi" value="95" class="form-control-block" min="0" max="100">
                            </div>
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary modal-cancel-btn">ยกเลิก</button>
                        <button type="submit" class="btn btn-primary">บันทึกข้อมูล</button>
                    </div>
                </form>
            </div>
        </div>

        <!-- New Product Modal -->
        <div id="newProductModal" class="modal-overlay">
            <div class="modal">
                <form id="newProductForm">
                    <div class="modal-header">
                        <h3 class="modal-title">เพิ่มแคตตาล็อกสินค้าใหม่</h3>
                        <button type="button" class="modal-close">&times;</button>
                    </div>
                    <div class="modal-body">
                        <div class="form-group">
                            <label>ชื่อรายการสินค้า</label>
                            <input type="text" id="addProdName" required class="form-control-block" placeholder="ตัวอย่างเช่น แม่พิมพ์, น็อตเกลียว">
                        </div>
                        <div class="form-row">
                            <div class="form-group">
                                <label>หน่วยนับหลัก</label>
                                <input type="text" id="addProdUnit" required class="form-control-block" placeholder="เช่น กิโลกรัม, ตัว, ชุด">
                            </div>
                            <div class="form-group">
                                <label>หมวดหมู่การจัดผังทางบัญชี</label>
                                <select id="addProdCategory" class="form-control-block" required>
                                    <option value="วัสดุสิ้นเปลือง">วัสดุสิ้นเปลือง (Consumables)</option>
                                    <option value="สินทรัพย์">สินทรัพย์ (Asset)</option>
                                    <option value="อะไหล่สำรอง">อะไหล่สำรอง (Spare Parts)</option>
                                    <option value="อื่นๆ">อื่นๆ</option>
                                </select>
                            </div>
                        </div>
                        <div class="form-row">
                            <div class="form-group">
                                <label>เกณฑ์สต็อกคงเหลือระดับต่ำ (Min)</label>
                                <input type="number" id="addProdMinStock" value="10" class="form-control-block" min="0">
                            </div>
                            <div class="form-group">
                                <label>สต็อกเริ่มต้นคงคลัง</label>
                                <input type="number" id="addProdCurrentStock" value="50" class="form-control-block" min="0">
                            </div>
                        </div>
                        
                        <div style="border-top:1px solid var(--border-color); margin-top:12px; padding-top:12px;">
                            <label style="font-size:12px; font-weight:600; display:block; margin-bottom:8px;">ผูกราคาต่อหน่วยตามซัพพลายเออร์ที่เสนอ</label>
                            ${state.suppliers.map(sup => `
                                <div class="form-group" style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
                                    <span style="font-size:12px;">${sup.name.split(" ")[0]}</span>
                                    <input type="number" class="sup-price-bind" data-supid="${sup.id}" placeholder="ระบุราคาบาท" style="width:180px; padding:4px 8px;" value="100">
                                </div>
                            `).join("")}
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary modal-cancel-btn">ยกเลิก</button>
                        <button type="submit" class="btn btn-primary">บันทึกข้อมูล</button>
                    </div>
                </form>
            </div>
        </div>
    `;
}

function initDatabaseModule() {
    renderDatabaseLists();

    // Setup drag and drop / upload triggers
    const zone = document.getElementById("dbDropZone");
    const input = document.getElementById("dbFileInput");

    zone.addEventListener("click", () => input.click());

    zone.addEventListener("dragover", (e) => {
        e.preventDefault();
        zone.style.borderColor = "var(--primary-light)";
    });

    zone.addEventListener("dragleave", () => {
        zone.style.borderColor = "var(--border-color)";
    });

    zone.addEventListener("drop", (e) => {
        e.preventDefault();
        zone.style.borderColor = "var(--border-color)";
        if (e.dataTransfer.files.length > 0) {
            handleFileUpload(e.dataTransfer.files[0]);
        }
    });

    input.addEventListener("change", (e) => {
        if (e.target.files.length > 0) {
            handleFileUpload(e.target.files[0]);
        }
    });
}

function renderDatabaseLists() {
    const supList = document.getElementById("dbSuppliersList");
    if (supList) {
        supList.innerHTML = state.suppliers.map(s => `
            <tr>
                <td style="font-weight:600;">${s.name}</td>
                <td>${s.creditTerms} วัน</td>
                <td>${s.deposit}%</td>
                <td>${formatNumber(s.shippingCost)}</td>
            </tr>
        `).join("");
    }

    const prodList = document.getElementById("dbProductsList");
    if (prodList) {
        prodList.innerHTML = state.products.map(p => {
            const firstSup = state.suppliers[0];
            const avgPrice = p.prices[firstSup ? firstSup.id : ''] || 0;
            return `
                <tr>
                    <td style="font-weight:600;">${p.name}</td>
                    <td><span class="badge badge-info">${p.category}</span></td>
                    <td>${p.unit}</td>
                    <td style="font-weight:600;">${formatNumber(avgPrice)} บาท</td>
                </tr>
            `;
        }).join("");
    }
}

// File Importing logic
function handleFileUpload(file) {
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const data = new Uint8Array(e.target.result);
            const workbook = XLSX.read(data, {type: 'array'});
            const firstSheet = workbook.SheetNames[0];
            const worksheet = workbook.Sheets[firstSheet];
            const jsonData = XLSX.utils.sheet_to_json(worksheet);

            if (jsonData.length === 0) {
                showNotification("danger", "ไฟล์ไม่มีข้อมูลที่ถูกต้องในการนำเข้า");
                return;
            }

            // Determine if importing products or suppliers based on key columns
            const firstRow = jsonData[0];
            if (firstRow["ชื่อซัพพลายเออร์"] || firstRow["supplierName"]) {
                // Import Suppliers
                jsonData.forEach((row, i) => {
                    const id = `SUP-${Date.now()}-${i}`;
                    const name = row["ชื่อซัพพลายเออร์"] || row["supplierName"] || "ไม่ระบุชื่อ";
                    const email = row["อีเมล"] || row["email"] || "info@supplier.com";
                    const contact = row["ผู้ติดต่อ"] || row["contact"] || "-";
                    const creditTerms = parseInt(row["เครดิตเทอม"] || row["creditTerms"] || 30);
                    const deposit = parseInt(row["มัดจำ"] || row["deposit"] || 0);
                    const deliveryKpi = parseInt(row["KPI"] || row["deliveryKpi"] || 95);
                    const shippingCost = parseInt(row["ค่าขนส่ง"] || row["shippingCost"] || 0);
                    
                    state.suppliers.push({
                        id, name, email, contact, creditTerms, deposit, deliveryKpi, shippingCost,
                        wht: 3, discountType: "percent", discountVal: 0
                    });
                });
                showNotification("success", `นำเข้าฐานข้อมูลซัพพลายเออร์สำเร็จ ${jsonData.length} รายการ!`);
            } else if (firstRow["ชื่อสินค้า"] || firstRow["productName"]) {
                // Import Products
                jsonData.forEach((row, i) => {
                    const id = `PROD-${Date.now()}-${i}`;
                    const name = row["ชื่อสินค้า"] || row["productName"] || "สินค้าไม่ระบุชื่อ";
                    const unit = row["หน่วยนับ"] || row["unit"] || "ชิ้น";
                    const category = row["หมวดบัญชี"] || row["category"] || "วัสดุสิ้นเปลือง";
                    const minStock = parseInt(row["จุดสั่งซื้อขั้นต่ำ"] || row["minStock"] || 10);
                    const currentStock = parseInt(row["สต็อกปัจจุบัน"] || row["currentStock"] || 0);
                    
                    // Bind price randomly to mock suppliers
                    const pricesObj = {};
                    state.suppliers.forEach(s => {
                        pricesObj[s.id] = parseInt(row["ราคา"] || row["price"] || 100) * (0.9 + Math.random() * 0.2); // +/- 10%
                    });

                    state.products.push({
                        id, name, unit, category, prices: pricesObj, minStock, currentStock
                    });
                });
                showNotification("success", `นำเข้าฐานข้อมูลสินค้าสำเร็จ ${jsonData.length} รายการ!`);
            } else {
                showNotification("danger", "โครงสร้างเทมเพลตข้อมูลไม่ถูกต้อง กรุณาอ้างอิงหัวตารางที่ถูกต้อง");
                return;
            }

            saveState();
            renderDatabaseLists();
            
        } catch (err) {
            console.error(err);
            showNotification("danger", "เกิดข้อผิดพลาดในการนำเข้าไฟล์: " + err.message);
        }
    };
    reader.readAsArrayBuffer(file);
}

// Export Database to Excel
function exportDataExcel() {
    const wb = XLSX.utils.book_new();
    
    // Suppliers sheet
    const wsSuppliers = XLSX.utils.json_to_sheet(state.suppliers);
    XLSX.book_append_sheet(wb, wsSuppliers, "Suppliers Database");
    
    // Products sheet
    const wsProducts = state.products.map(p => {
        const item = {
            "รหัสสินค้า": p.id,
            "ชื่อสินค้า": p.name,
            "หมวดบัญชี": p.category,
            "หน่วยนับ": p.unit,
            "ระดับสต็อกขั้นต่ำ": p.minStock,
            "สต็อกคงเหลือ": p.currentStock
        };
        return item;
    });
    const wsProd = XLSX.utils.json_to_sheet(wsProducts);
    XLSX.book_append_sheet(wb, wsProd, "Products Database");
    
    XLSX.writeFile(wb, "Shonan_SupplyChain_Database.xlsx");
    showNotification("success", "ส่งออกฐานข้อมูลจัดซื้อสำเร็จเป็นไฟล์ Excel!");
}

// Export Database to CSV
function exportDataCSV() {
    const wsProducts = state.products.map(p => {
        return {
            "productId": p.id,
            "productName": p.name,
            "category": p.category,
            "unit": p.unit,
            "currentStock": p.currentStock
        };
    });
    
    const ws = XLSX.utils.json_to_sheet(wsProducts);
    const csvOutput = XLSX.utils.sheet_to_csv(ws);
    
    const blob = new Blob([csvOutput], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "Shonan_Products_Catalog.csv";
    link.style.display = "none";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    showNotification("success", "ส่งออกฐานข้อมูลเป็นไฟล์ CSV เรียบร้อย!");
}

// Manual Form Modals
function openNewSupplierModal() {
    const modal = document.getElementById("newSupplierModal");
    modal.style.display = "flex";
    modal.querySelector(".modal-close").onclick = () => modal.style.display = "none";
    modal.querySelector(".modal-cancel-btn").onclick = () => modal.style.display = "none";
    
    const form = document.getElementById("newSupplierForm");
    form.onsubmit = (e) => {
        e.preventDefault();
        const sup = {
            id: `SUP-${Date.now()}`,
            name: document.getElementById("addSupName").value,
            email: document.getElementById("addSupEmail").value,
            contact: document.getElementById("addSupContact").value,
            creditTerms: parseInt(document.getElementById("addSupCredit").value),
            deposit: parseInt(document.getElementById("addSupDeposit").value),
            shippingCost: parseInt(document.getElementById("addSupShipping").value),
            deliveryKpi: parseInt(document.getElementById("addSupKpi").value),
            wht: 3,
            discountType: "percent",
            discountVal: 0
        };
        state.suppliers.push(sup);
        saveState();
        showNotification("success", `บันทึกซัพพลายเออร์ ${sup.name} สำเร็จ!`);
        modal.style.display = "none";
        renderDatabaseLists();
    };
}

function openNewProductModal() {
    const modal = document.getElementById("newProductModal");
    modal.style.display = "flex";
    modal.querySelector(".modal-close").onclick = () => modal.style.display = "none";
    modal.querySelector(".modal-cancel-btn").onclick = () => modal.style.display = "none";
    
    const form = document.getElementById("newProductForm");
    form.onsubmit = (e) => {
        e.preventDefault();
        const prices = {};
        form.querySelectorAll(".sup-price-bind").forEach(input => {
            prices[input.dataset.supid] = parseInt(input.value) || 0;
        });

        const prod = {
            id: `PROD-${Date.now()}`,
            name: document.getElementById("addProdName").value,
            unit: document.getElementById("addProdUnit").value,
            category: document.getElementById("addProdCategory").value,
            minStock: parseInt(document.getElementById("addProdMinStock").value),
            currentStock: parseInt(document.getElementById("addProdCurrentStock").value),
            prices
        };

        state.products.push(prod);
        saveState();
        showNotification("success", `เพิ่มสินค้า ${prod.name} เข้าบัญชีคลังสำเร็จ!`);
        modal.style.display = "none";
        renderDatabaseLists();
    };
}

// ==========================================================================
// 4. PR Issuance (ฝ่ายผลิต)
// ==========================================================================
let prDraftItems = [];

function getPRHTML() {
    const user = EMPLOYEES[state.currentUserId];
    return `
        <div style="display:grid; grid-template-columns: 1fr; gap:20px;">
            <!-- Create PR Form -->
            <div class="card" id="prCreatorContainer">
                <h3 style="margin-bottom:12px;"><i class="lucide-file-text"></i> บันทึกใบขอซื้อใหม่ (PR Creation Form)</h3>
                <p style="font-size:12px; color:var(--text-secondary); margin-bottom:20px;">
                    ฝ่ายผลิตสามารถสร้างเอกสารเพื่อขออนุมัติการสั่งจัดซื้อสินค้าตามสายงาน
                </p>
                
                <div class="form-row" style="margin-bottom:12px;">
                    <div class="form-group">
                        <label>ผู้เสนอขอซื้อ (Requester)</label>
                        <input type="text" class="form-control-block" readonly value="${user.name}">
                    </div>
                    <div class="form-group">
                        <label>ฝ่าย / แผนก</label>
                        <input type="text" class="form-control-block" readonly value="${user.dept}">
                    </div>
                </div>

                <div style="background-color:rgba(0,0,0,0.02); padding:16px; border-radius:8px; border:1px solid var(--border-color); margin-bottom:20px;">
                    <h5 style="margin-bottom:12px; font-weight:600;">เลือกรายการสินค้า</h5>
                    <div class="form-row">
                        <div class="form-group">
                            <label>รายการสินค้า</label>
                            <select id="prFormProduct" class="form-control-block">
                                <option value="">-- เลือกรายการสินค้า --</option>
                                ${state.products.map(p => `<option value="${p.id}">${p.name}</option>`).join("")}
                            </select>
                        </div>
                        <div class="form-row">
                            <div class="form-group">
                                <label>จำนวน</label>
                                <input type="number" id="prFormQty" class="form-control-block" value="10" min="1">
                            </div>
                            <div class="form-group">
                                <label>หน่วย</label>
                                <input type="text" id="prFormUnit" class="form-control-block" readonly value="-">
                            </div>
                        </div>
                    </div>
                    
                    <div class="form-row">
                        <div class="form-group">
                            <label>ประเภทหมวดบัญชี (Accounting Code)</label>
                            <input type="text" id="prFormCategory" class="form-control-block" readonly value="-">
                        </div>
                        <div class="form-group">
                            <label>ราคาอ้างอิงต่อหน่วย (บาท)</label>
                            <input type="number" id="prFormTargetPrice" class="form-control-block" value="0">
                        </div>
                    </div>
                    
                    <button type="button" class="btn btn-secondary btn-sm" id="btnPrAddItem"><i class="lucide-plus"></i> เพิ่มเข้าใบขอซื้อ</button>
                </div>

                <h4 style="margin-bottom:12px;">รายการสินค้าในร่าง PR ของท่าน</h4>
                <div class="table-container" style="margin-bottom:16px;">
                    <table>
                        <thead>
                            <tr>
                                <th>ชื่อรายการ</th>
                                <th>หมวดบัญชี</th>
                                <th style="text-align:right;">จำนวน</th>
                                <th>หน่วย</th>
                                <th style="text-align:right;">ราคาต่อหน่วย</th>
                                <th style="text-align:right;">ราคารวมประมาณ</th>
                                <th>การจัดการ</th>
                            </tr>
                        </thead>
                        <tbody id="prDraftTable">
                            <tr>
                                <td colspan="7" style="text-align:center; color:var(--text-muted);">ยังไม่มีรายการสินค้าถูกเลือก</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div style="display:flex; justify-content:flex-end; gap:8px;">
                    <button class="btn btn-primary" id="btnPrSubmitForApproval"><i class="lucide-send"></i> ส่งเรื่องขออนุมัติ PR</button>
                </div>
            </div>

            <!-- PR List Database -->
            <div class="card">
                <h4 style="margin-bottom:12px;">ประวัติและตารางติดตามใบขอซื้อ (PR Records & Workflows)</h4>
                <div class="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>เลขที่ PR</th>
                                <th>ผู้จัดทำ</th>
                                <th>แผนก</th>
                                <th>วันที่ยื่น</th>
                                <th>จำนวนรายการ</th>
                                <th>สถานะ PR</th>
                                <th>การจัดการ</th>
                            </tr>
                        </thead>
                        <tbody id="prRecordsTable">
                            <!-- Filled in JS -->
                        </tbody>
                    </table>
                </div>
            </div>
        </div>

        <!-- PR Detail View Modal (Print Preview) -->
        <div id="prDetailModal" class="modal-overlay">
            <div class="modal" style="max-width: 800px;">
                <div class="modal-header">
                    <h3 class="modal-title">ข้อมูลและหน้าตาร่างเอกสาร PR</h3>
                    <button class="modal-close">&times;</button>
                </div>
                <div class="modal-body" id="prDetailModalBody" style="background:#ffffff; color:#000;">
                    <!-- Print template content rendered dynamically -->
                </div>
                <div class="modal-footer">
                    <button class="btn btn-secondary modal-cancel-btn">ปิด</button>
                    <button class="btn btn-primary" id="btnPrPrintPdf"><i class="lucide-printer"></i> ดาวน์โหลด PDF / พิมพ์</button>
                </div>
            </div>
        </div>
    `;
}

function initPRModule() {
    prDraftItems = [];
    const prodSelect = document.getElementById("prFormProduct");
    
    prodSelect.addEventListener("change", () => {
        const prod = state.products.find(p => p.id === prodSelect.value);
        if (prod) {
            document.getElementById("prFormUnit").value = prod.unit;
            document.getElementById("prFormCategory").value = prod.category;
            
            // Get price from supplier 1 as default reference
            const defaultPrice = prod.prices[state.suppliers[0].id] || 0;
            document.getElementById("prFormTargetPrice").value = defaultPrice;
        }
    });

    document.getElementById("btnPrAddItem").addEventListener("click", () => {
        const prodId = prodSelect.value;
        const qty = parseInt(document.getElementById("prFormQty").value);
        const price = parseFloat(document.getElementById("prFormTargetPrice").value);

        if (!prodId || isNaN(qty) || qty <= 0) {
            showNotification("danger", "กรุณาเลือกสินค้าและระบุจำนวน");
            return;
        }

        const prod = state.products.find(p => p.id === prodId);
        
        // Add to draft list
        prDraftItems.push({
            prodId,
            name: prod.name,
            category: prod.category,
            qty,
            unit: prod.unit,
            targetPrice: price
        });

        renderPrDraft();
        showNotification("success", `เพิ่ม ${prod.name} ลงในร่างเรียบร้อย!`);
    });

    document.getElementById("btnPrSubmitForApproval").addEventListener("click", () => {
        submitPRForApproval();
    });

    renderPRRecordsTable();
}

function renderPrDraft() {
    const tbody = document.getElementById("prDraftTable");
    if (prDraftItems.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; color:var(--text-muted);">ยังไม่มีรายการสินค้าถูกเลือก</td></tr>`;
        return;
    }

    tbody.innerHTML = prDraftItems.map((item, index) => `
        <tr>
            <td style="font-weight:600;">${item.name}</td>
            <td><span class="badge badge-info">${item.category}</span></td>
            <td style="text-align:right; font-weight:600;">${formatNumber(item.qty)}</td>
            <td>${item.unit}</td>
            <td style="text-align:right;">${formatNumber(item.targetPrice)}</td>
            <td style="text-align:right; font-weight:700;">${formatNumber(item.qty * item.targetPrice)}</td>
            <td>
                <button class="btn btn-danger btn-sm" onclick="removePrDraftItem(${index})"><i class="lucide-trash"></i></button>
            </td>
        </tr>
    `).join("");
}

function removePrDraftItem(index) {
    prDraftItems.splice(index, 1);
    renderPrDraft();
}

function submitPRForApproval() {
    if (prDraftItems.length === 0) {
        showNotification("danger", "กรุณาเพิ่มรายการสินค้าก่อนส่งขออนุมัติ");
        return;
    }

    const user = EMPLOYEES[state.currentUserId];
    const newPr = {
        id: `PR-${Date.now().toString().slice(-4)}`,
        requester: user.name,
        dept: user.dept,
        date: new Date().toISOString().split("T")[0],
        items: [...prDraftItems],
        status: user.role === "prod_manager" ? "Approved" : "Pending", // If manager makes it, auto approved
        approver: user.role === "prod_manager" ? user.name : null
    };

    state.prs.push(newPr);
    saveState();
    showNotification("success", `สร้างเอกสาร ${newPr.id} และส่งเรื่องถึงผู้บังคับบัญชาเพื่ออนุมัติแล้ว!`);
    
    // Clear draft
    prDraftItems = [];
    renderPrDraft();
    renderPRRecordsTable();
}

function renderPRRecordsTable() {
    const tbody = document.getElementById("prRecordsTable");
    if (!tbody) return;

    tbody.innerHTML = state.prs.map(pr => {
        let badgeClass = "badge-warning";
        if (pr.status === "Approved") badgeClass = "badge-success";
        if (pr.status === "PO Issued") badgeClass = "badge-info";
        if (pr.status === "Rejected") badgeClass = "badge-danger";

        const user = EMPLOYEES[state.currentUserId];
        let actionButtons = `<button class="btn btn-secondary btn-sm" onclick="viewPRDetail('${pr.id}')"><i class="lucide-eye"></i> ดูใบขอซื้อ</button>`;
        
        // Show approval button for manager
        if (pr.status === "Pending" && (user.role === "prod_manager" || user.role === "manager")) {
            actionButtons += `
                <button class="btn btn-success btn-sm" onclick="approvePR('${pr.id}', true)"><i class="lucide-check"></i> อนุมัติ</button>
                <button class="btn btn-danger btn-sm" onclick="approvePR('${pr.id}', false)"><i class="lucide-x"></i> ปฏิเสธ</button>
            `;
        }

        return `
            <tr>
                <td style="font-weight:600;">${pr.id}</td>
                <td>${pr.requester}</td>
                <td>${pr.dept}</td>
                <td>${pr.date}</td>
                <td>${pr.items.length} รายการ</td>
                <td><span class="badge ${badgeClass}">${pr.status}</span></td>
                <td>
                    <div style="display:flex; gap:4px;">
                        ${actionButtons}
                    </div>
                </td>
            </tr>
        `;
    }).join("");
}

function approvePR(prId, approve) {
    const pr = state.prs.find(p => p.id === prId);
    if (!pr) return;

    const user = EMPLOYEES[state.currentUserId];
    pr.status = approve ? "Approved" : "Rejected";
    pr.approver = user.name;
    
    saveState();
    showNotification("success", `บันทึกคำสั่งจัดซื้อใบ PR ${prId} เป็น: ${pr.status}`);
    renderPRRecordsTable();
}

function viewPRDetail(prId) {
    const pr = state.prs.find(p => p.id === prId);
    if (!pr) return;

    const modal = document.getElementById("prDetailModal");
    const container = document.getElementById("prDetailModalBody");
    modal.style.display = "flex";

    // Setup Close handler
    modal.querySelector(".modal-close").onclick = () => modal.style.display = "none";
    modal.querySelector(".modal-cancel-btn").onclick = () => modal.style.display = "none";

    const totalPrAmount = pr.items.reduce((sum, item) => sum + (item.qty * item.targetPrice), 0);

    // Build the dynamic PDF page preview
    container.innerHTML = `
        <div class="print-container" style="display:block; border:1px solid #ddd; padding:24px; border-radius:8px;">
            <div class="print-header">
                <div class="print-company-info">
                    <h2>บริษัท โชนัน ยูนิเทค (ประเทศไทย) จำกัด</h2>
                    <p>นิคมอุตสาหกรรมเกตเวย์ซิตี้ ต.หัวสำโรง อ.แปลงยาว จ.ฉะเชิงเทรา 24190</p>
                    <p>โทร: 038-575-725 แฟกซ์: 038-575-726</p>
                </div>
                <div class="print-doc-meta">
                    <h1>ใบขอซื้อสินค้า (PR)</h1>
                    <table>
                        <tr>
                            <td><strong>เลขที่เอกสาร:</strong></td>
                            <td>${pr.id}</td>
                        </tr>
                        <tr>
                            <td><strong>วันที่จัดทำ:</strong></td>
                            <td>${pr.date}</td>
                        </tr>
                    </table>
                </div>
            </div>
            
            <div class="print-parties" style="margin-top:16px;">
                <div class="print-party-box">
                    <h3>ข้อมูลผู้ขอจัดซื้อ</h3>
                    <p><strong>ชื่อผู้เสนอขอ:</strong> ${pr.requester}</p>
                    <p><strong>ฝ่ายงาน:</strong> ${pr.dept}</p>
                    <p><strong>วัตถุประสงค์:</strong> เพื่อการใช้งานในการผลิตโรงงานแปรรูปเหล็กชิ้นส่วน</p>
                </div>
                <div class="print-party-box">
                    <h3>สถานะการอนุมัติ</h3>
                    <p><strong>ผู้อนุมัติสายการผลิต:</strong> ${pr.approver || 'รอดำเนินการอนุมัติ'}</p>
                    <p><strong>สถานะเอกสาร:</strong> ${pr.status}</p>
                </div>
            </div>
            
            <table class="print-table" style="margin-top:16px;">
                <thead>
                    <tr>
                        <th style="width:50px;">ลำดับ</th>
                        <th>ชื่อสินค้า / รายการ</th>
                        <th>หมวดบัญชี</th>
                        <th style="width:80px; text-align:right;">จำนวน</th>
                        <th style="width:80px;">หน่วยนับ</th>
                        <th style="width:100px; text-align:right;">ราคากลางต่อหน่วย</th>
                        <th style="width:120px; text-align:right;">ราคารวมประมาณ</th>
                    </tr>
                </thead>
                <tbody>
                    ${pr.items.map((item, index) => `
                        <tr>
                            <td style="text-align:center;">${index + 1}</td>
                            <td><strong>${item.name}</strong></td>
                            <td>${item.category}</td>
                            <td style="text-align:right;">${formatNumber(item.qty)}</td>
                            <td style="text-align:center;">${item.unit}</td>
                            <td style="text-align:right;">${formatNumber(item.targetPrice)}</td>
                            <td style="text-align:right; font-weight:700;">${formatNumber(item.qty * item.targetPrice)}</td>
                        </tr>
                    `).join("")}
                </tbody>
            </table>
            
            <div class="print-summary">
                <table class="print-summary-table">
                    <tr>
                        <td><strong>ราคารวมประเมิน:</strong></td>
                        <td style="text-align:right; font-weight:700; font-size:14px; border-bottom:2px double #333;">${formatNumber(totalPrAmount)} บาท</td>
                    </tr>
                </table>
            </div>
            
            <div class="print-signatures">
                <div class="print-sig-box">
                    <p style="margin-bottom:30px;">(ลงชื่อ) .............................................</p>
                    <p><strong>${pr.requester}</strong></p>
                    <p>ผู้เสนอเอกสารจัดซื้อ</p>
                </div>
                <div class="print-sig-box">
                    <p style="margin-bottom:30px;">(ลงชื่อ) .............................................</p>
                    <p><strong>${pr.approver || 'รอดำเนินการ'}</strong></p>
                    <p>หัวหน้า / ผู้จัดการฝ่ายผลิต</p>
                </div>
                <div class="print-sig-box">
                    <p style="margin-bottom:30px;">(ลงชื่อ) .............................................</p>
                    <p><strong>.............................................</strong></p>
                    <p>เจ้าหน้าที่จัดซื้อ (รับเอกสาร)</p>
                </div>
            </div>
        </div>
    `;

    document.getElementById("btnPrPrintPdf").onclick = () => {
        exportPrPdf(pr.id);
    };
}

// Generate Thai PDF using html2pdf.js
function exportPrPdf(prId) {
    const element = document.getElementById("prDetailModalBody");
    const opt = {
        margin:       [0.4, 0.4, 0.4, 0.4],
        filename:     `PR-${prId}.pdf`,
        image:        { type: 'jpeg', quality: 0.98 },
        html2canvas:  { scale: 2, useCORS: true, letterRendering: true },
        jsPDF:        { unit: 'in', format: 'a4', orientation: 'portrait' }
    };
    
    // Execute html2pdf conversion
    html2pdf().from(element).set(opt).save();
    showNotification("success", `ดาวน์โหลดเอกสาร PDF ใบ PR-${prId} สำเร็จ!`);
}

// ==========================================================================
// 5. PO Issuance & Auto-Split PO (จัดซื้อ)
// ==========================================================================
function getPOHTML() {
    return `
        <div style="display:grid; grid-template-columns: 1fr; gap:20px;">
            <!-- Pending PRs for PO processing -->
            <div class="card">
                <h3 style="margin-bottom:12px;"><i class="lucide-layers"></i> ออกใบสั่งซื้อ PO จาก PR ที่ได้รับอนุมัติ</h3>
                <p style="font-size:12px; color:var(--text-secondary); margin-bottom:20px;">
                    ดึงรายการความต้องการสั่งซื้อของฝ่ายผลิตมาสร้างใบสั่งซื้อ PO แยกประเภททางบัญชีโดยอัตโนมัติ
                </p>
                <div class="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>เลขที่ PR</th>
                                <th>ผู้เสนอขอ</th>
                                <th>แผนก</th>
                                <th>รายการสินค้า</th>
                                <th>หมวดบัญชีที่มีในเอกสาร</th>
                                <th>การจัดการ</th>
                            </tr>
                        </thead>
                        <tbody id="poPendingPrsTable">
                            <!-- Filled in JS -->
                        </tbody>
                    </table>
                </div>
            </div>

            <!-- Existing POs Table -->
            <div class="card">
                <h3 style="margin-bottom:12px;">ข้อมูลใบสั่งซื้อสินค้าออก (Purchase Orders Database)</h3>
                <div class="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>เลขที่ PO</th>
                                <th>เลขที่ PR อ้างอิง</th>
                                <th>ซัพพลายเออร์</th>
                                <th>วันที่สั่งซื้อ</th>
                                <th>หมวดบัญชี</th>
                                <th>ยอดเงินรวม (บาท)</th>
                                <th>การส่งอีเมล</th>
                                <th>สถานะอนุมัติ PO</th>
                                <th>การจัดการ</th>
                            </tr>
                        </thead>
                        <tbody id="poListTable">
                            <!-- Filled in JS -->
                        </tbody>
                    </table>
                </div>
            </div>
        </div>

        <!-- PO Detail Modal (Print Preview & Approval) -->
        <div id="poDetailModal" class="modal-overlay">
            <div class="modal" style="max-width: 800px;">
                <div class="modal-header">
                    <h3 class="modal-title">หน้าตาแบบฟอร์มเอกสารใบสั่งซื้อ PO</h3>
                    <button class="modal-close">&times;</button>
                </div>
                <div class="modal-body" id="poDetailModalBody" style="background:#ffffff; color:#000;">
                    <!-- Print template content rendered dynamically -->
                </div>
                <div class="modal-footer">
                    <button class="btn btn-secondary modal-cancel-btn">ปิด</button>
                    <button class="btn btn-primary" id="btnPoPrintPdf"><i class="lucide-printer"></i> ดาวน์โหลด PDF / พิมพ์</button>
                </div>
            </div>
        </div>
    `;
}

function initPOModule() {
    renderPendingPrsForPO();
    renderPOListTable();
}

function renderPendingPrsForPO() {
    const tbody = document.getElementById("poPendingPrsTable");
    if (!tbody) return;

    const pendingPrs = state.prs.filter(pr => pr.status === "Approved");
    
    if (pendingPrs.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; color:var(--text-muted);">ไม่มีรายการ PR รอจัดทำ PO ในขณะนี้</td></tr>`;
        return;
    }

    tbody.innerHTML = pendingPrs.map(pr => {
        // Collect accounting categories
        const categories = [...new Set(pr.items.map(item => item.category))];
        const categoryLabels = categories.map(cat => `<span class="badge badge-info">${cat}</span>`).join(" ");

        return `
            <tr>
                <td style="font-weight:600;">${pr.id}</td>
                <td>${pr.requester}</td>
                <td>${pr.dept}</td>
                <td>${pr.items.map(i => `${i.name} (${i.qty})`).join(", ")}</td>
                <td>${categoryLabels}</td>
                <td>
                    <button class="btn btn-primary btn-sm" onclick="processPrToPO('${pr.id}')">
                        <i class="lucide-split"></i> ดำเนินการแยกและออก PO
                    </button>
                </td>
            </tr>
        `;
    }).join("");
}

// 5. AUTO-SPLIT PO BY ACCOUNTING CATEGORY
function processPrToPO(prId) {
    const pr = state.prs.find(p => p.id === prId);
    if (!pr) return;

    // Group items by accounting category
    const itemsByCategory = {};
    pr.items.forEach(item => {
        if (!itemsByCategory[item.category]) {
            itemsByCategory[item.category] = [];
        }
        itemsByCategory[item.category].push(item);
    });

    const user = EMPLOYEES[state.currentUserId];
    const createdPOs = [];

    // Select the best supplier for each item (using Supplier A as default if no compare is run)
    const defaultSup = state.suppliers[0];

    // For each category, create a separate PO
    Object.keys(itemsByCategory).forEach((category, index) => {
        const catItems = itemsByCategory[category];
        const suffix = String.fromCharCode(65 + index); // A, B, C...
        const poId = `PO-2026-${prId.split("-").pop()}-${suffix}`;

        // Build PO Items with price mapping
        const poItems = catItems.map(item => {
            const prod = state.products.find(p => p.id === item.prodId);
            const unitPrice = prod ? (prod.prices[defaultSup.id] || 100) : 100;
            return {
                prodId: item.prodId,
                name: item.name,
                qty: item.qty,
                unit: item.unit,
                price: unitPrice,
                total: item.qty * unitPrice
            };
        });

        const totalAmount = poItems.reduce((sum, item) => sum + item.total, 0);

        const newPo = {
            id: poId,
            prId: pr.id,
            creator: user.name,
            supplierId: defaultSup.id,
            supplierName: defaultSup.name,
            date: new Date().toISOString().split("T")[0],
            category: category,
            items: poItems,
            totalAmount: totalAmount,
            status: "Pending", // Needs supervisor/manager PO approval
            emailSent: false,
            emailDate: null
        };

        state.pos.push(newPo);
        createdPOs.push(newPo.id);
    });

    // Update PR Status
    pr.status = "PO Issued";
    saveState();

    showNotification("success", `ประมวลผลสำเร็จ! แยกเอกสาร PR อ้างอิงออกเป็นใบ PO จำนวน ${createdPOs.length} ฉบับตามหมวดผังบัญชี: ${createdPOs.join(", ")}`);
    
    renderPendingPrsForPO();
    renderPOListTable();
}

function renderPOListTable() {
    const tbody = document.getElementById("poListTable");
    if (!tbody) return;

    if (state.pos.length === 0) {
        tbody.innerHTML = `<tr><td colspan="9" style="text-align:center; color:var(--text-muted);">ไม่มีรายการใบสั่งซื้อ PO</td></tr>`;
        return;
    }

    tbody.innerHTML = state.pos.map(po => {
        let badgeClass = "badge-warning";
        if (po.status === "Approved" || po.status === "Emailed" || po.status === "Delivered") badgeClass = "badge-success";
        if (po.status === "Rejected") badgeClass = "badge-danger";

        const user = EMPLOYEES[state.currentUserId];
        let actionButtons = `<button class="btn btn-secondary btn-sm" onclick="viewPODetail('${po.id}')"><i class="lucide-eye"></i> ตรวจสอบ</button>`;

        // Show PO Approval buttons for Procurement management
        if (po.status === "Pending" && (user.role === "supervisor" || user.role === "manager")) {
            actionButtons += `
                <button class="btn btn-success btn-sm" onclick="approvePO('${po.id}', true)"><i class="lucide-check"></i> อนุมัติ</button>
                <button class="btn btn-danger btn-sm" onclick="approvePO('${po.id}', false)"><i class="lucide-x"></i> ปฏิเสธ</button>
            `;
        }

        const emailBadge = po.emailSent 
            ? `<span class="badge badge-success"><i class="lucide-mail"></i> ส่งแล้ว (${po.emailDate.split(" ")[0]})</span>` 
            : `<span class="badge badge-secondary"><i class="lucide-mail-warning"></i> รอดำเนินการ</span>`;

        return `
            <tr>
                <td style="font-weight:600;">${po.id}</td>
                <td>${po.prId}</td>
                <td style="max-width: 150px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${po.supplierName}</td>
                <td>${po.date}</td>
                <td><span class="badge badge-info">${po.category}</span></td>
                <td style="font-weight:600;">${formatNumber(po.totalAmount)}</td>
                <td>${emailBadge}</td>
                <td><span class="badge ${badgeClass}">${po.status}</span></td>
                <td>
                    <div style="display:flex; gap:4px;">
                        ${actionButtons}
                    </div>
                </td>
            </tr>
        `;
    }).reverse().join(""); // Show latest POs first
}

function approvePO(poId, approve) {
    const po = state.pos.find(p => p.id === poId);
    if (!po) return;

    const user = EMPLOYEES[state.currentUserId];
    po.status = approve ? "Approved" : "Rejected";
    po.approver = user.name;
    
    // 6. AUTO SUPPLIER EMAIL ACTION WHEN APPROVED
    if (approve) {
        simulateAutoEmail(po);
    }

    saveState();
    showNotification("success", `บันทึกอนุมัติ PO ${poId} สำเร็จ`);
    renderPOListTable();
}

// 6. Simulation of Automated Email to Supplier
function simulateAutoEmail(po) {
    const sup = state.suppliers.find(s => s.id === po.supplierId || s.name === po.supplierName);
    if (!sup) return;

    // Simulate delay
    setTimeout(() => {
        po.emailSent = true;
        po.emailDate = new Date().toISOString().replace("T", " ").slice(0, 19);
        
        // Add to email logs
        const log = {
            id: `LOG-${Date.now()}`,
            poId: po.id,
            recipient: sup.email,
            subject: `สั่งซื้อสินค้าอ้างอิงใบสั่งซื้อ ${po.id} - บริษัท โชนัน ยูนิเทค (ประเทศไทย) จำกัด`,
            status: "success",
            timestamp: po.emailDate
        };
        state.emailLogs.push(log);
        saveState();

        // Update view if on PO page
        if (state.activeMenu === "po") {
            renderPOListTable();
        }

        showNotification("success", `ส่งอีเมลใบจัดซื้อแนบ PDF ไปยังซัพพลายเออร์ ${sup.name} (${sup.email}) สำเร็จ!`);
    }, 1500);
}

function viewPODetail(poId) {
    const po = state.pos.find(p => p.id === poId);
    if (!po) return;

    const modal = document.getElementById("poDetailModal");
    const container = document.getElementById("poDetailModalBody");
    modal.style.display = "flex";

    // Setup Close handler
    modal.querySelector(".modal-close").onclick = () => modal.style.display = "none";
    modal.querySelector(".modal-cancel-btn").onclick = () => modal.style.display = "none";

    const subtotal = po.totalAmount;
    const vat = Math.round(subtotal * 0.07);
    const net = subtotal + vat;

    // Build the dynamic PDF PO preview
    container.innerHTML = `
        <div class="print-container" style="display:block; border:1px solid #ddd; padding:24px; border-radius:8px;">
            <div class="print-header">
                <div class="print-company-info">
                    <h2>บริษัท โชนัน ยูนิเทค (ประเทศไทย) จำกัด</h2>
                    <p>นิคมอุตสาหกรรมเกตเวย์ซิตี้ ต.หัวสำโรง อ.แปลงยาว จ.ฉะเชิงเทรา 24190</p>
                    <p>เลขประจำตัวผู้เสียภาษี: 01055440xxxxx</p>
                </div>
                <div class="print-doc-meta">
                    <h1>ใบสั่งซื้อสินค้า (PO)</h1>
                    <table>
                        <tr>
                            <td><strong>เลขที่ใบสั่งซื้อ:</strong></td>
                            <td>${po.id}</td>
                        </tr>
                        <tr>
                            <td><strong>วันที่สั่งซื้อ:</strong></td>
                            <td>${po.date}</td>
                        </tr>
                        <tr>
                            <td><strong>ใบขอซื้ออ้างอิง:</strong></td>
                            <td>${po.prId}</td>
                        </tr>
                    </table>
                </div>
            </div>
            
            <div class="print-parties" style="margin-top:16px;">
                <div class="print-party-box">
                    <h3>ผู้สั่งผลิต / ผู้ซื้อ</h3>
                    <p><strong>ฝ่ายจัดซื้อจัดจ้าง โชนัน ยูนิเทค</strong></p>
                    <p>ผู้จัดทำเอกสาร: ${po.creator}</p>
                    <p>แผนกจัดวางผังบัญชี: <span style="text-decoration:underline;">${po.category}</span></p>
                </div>
                <div class="print-party-box">
                    <h3>ซัพพลายเออร์ผู้รับคำสั่ง</h3>
                    <p><strong>${po.supplierName}</strong></p>
                    <p>ที่อยู่ติดต่อประสานงานซัพพลายเออร์</p>
                    <p>อีเมลแจ้งส่ง PO: ${state.suppliers.find(s => s.name === po.supplierName)?.email || '-'}</p>
                </div>
            </div>
            
            <table class="print-table" style="margin-top:16px;">
                <thead>
                    <tr>
                        <th style="width:50px;">ลำดับ</th>
                        <th>รายการสินค้า / รายการสั่งสั่งซื้อ</th>
                        <th style="width:80px; text-align:right;">จำนวน</th>
                        <th style="width:80px;">หน่วย</th>
                        <th style="width:100px; text-align:right;">ราคาต่อหน่วย</th>
                        <th style="width:120px; text-align:right;">จำนวนเงินสุทธิ</th>
                    </tr>
                </thead>
                <tbody>
                    ${po.items.map((item, index) => `
                        <tr>
                            <td style="text-align:center;">${index + 1}</td>
                            <td><strong>${item.name}</strong></td>
                            <td style="text-align:right;">${formatNumber(item.qty)}</td>
                            <td style="text-align:center;">${item.unit}</td>
                            <td style="text-align:right;">${formatNumber(item.price)}</td>
                            <td style="text-align:right; font-weight:700;">${formatNumber(item.total)}</td>
                        </tr>
                    `).join("")}
                </tbody>
            </table>
            
            <div style="display:flex; justify-content:space-between; margin-top:16px;">
                <div style="font-size:11px; max-width:400px; line-height:1.5;">
                    <p><strong>เงื่อนไขการชำระเงิน:</strong> เครดิตเทอมทางการค้าตามตกลง</p>
                    <p><strong>กำหนดส่งสินค้า:</strong> ภายใน 15-30 วันหลังจากได้รับเอกสารใบสั่งซื้อ</p>
                </div>
                <table class="print-summary-table">
                    <tr>
                        <td>มูลค่าสินค้าก่อนภาษี:</td>
                        <td style="text-align:right;">${formatNumber(subtotal)} บาท</td>
                    </tr>
                    <tr>
                        <td>ภาษีมูลค่าเพิ่ม (VAT 7%):</td>
                        <td style="text-align:right;">${formatNumber(vat)} บาท</td>
                    </tr>
                    <tr>
                        <td><strong>จำนวนเงินรวมสุทธิ:</strong></td>
                        <td style="text-align:right; font-weight:700; font-size:14px; border-bottom:2px double #333;">${formatNumber(net)} บาท</td>
                    </tr>
                </table>
            </div>
            
            <div class="print-signatures" style="margin-top:40px;">
                <div class="print-sig-box">
                    <p style="margin-bottom:30px;">(ลงชื่อ) .............................................</p>
                    <p><strong>${po.creator}</strong></p>
                    <p>เจ้าหน้าที่จัดจัดทำ</p>
                </div>
                <div class="print-sig-box">
                    <p style="margin-bottom:30px;">(ลงชื่อ) .............................................</p>
                    <p><strong>${po.approver || 'ยังไม่ได้รับการอนุมัติ'}</strong></p>
                    <p>ผู้มีอำนาจอนุมัติจัดซื้อ</p>
                </div>
                <div class="print-sig-box">
                    <p style="margin-bottom:30px;">(ลงชื่อ) .............................................</p>
                    <p><strong>.............................................</strong></p>
                    <p>ซัพพลายเออร์รับงาน (ลงนามตอบรับ)</p>
                </div>
            </div>
        </div>
    `;

    document.getElementById("btnPoPrintPdf").onclick = () => {
        exportPoPdf(po.id);
    };
}

function exportPoPdf(poId) {
    const element = document.getElementById("poDetailModalBody");
    const opt = {
        margin:       [0.4, 0.4, 0.4, 0.4],
        filename:     `PO-${poId}.pdf`,
        image:        { type: 'jpeg', quality: 0.98 },
        html2canvas:  { scale: 2, useCORS: true, letterRendering: true },
        jsPDF:        { unit: 'in', format: 'a4', orientation: 'portrait' }
    };
    
    html2pdf().from(element).set(opt).save();
    showNotification("success", `ดาวน์โหลดเอกสาร PDF ใบ PO-${poId} สำเร็จ!`);
}

// ==========================================================================
// 7. Tracking & Claims (ติดตามสินค้า & แจ้งเคลม)
// ==========================================================================
function getTrackingHTML() {
    return `
        <div class="card" style="margin-bottom:20px;">
            <h3>ติดตามสถานะใบสั่งจัดซื้อและรับเข้าสินค้า (Delivery Tracker & Claims)</h3>
            <p style="font-size:12px; color:var(--text-secondary); margin-bottom: 20px;">
                เฝ้าตรวจติดตามรายการส่งมอบและบันทึกความเสียหายเคลมสินค้าเสียหายชำรุดแบบทันที
            </p>
            
            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>เลขที่ PO</th>
                            <th>ซัพพลายเออร์</th>
                            <th>หมวดหมู่บัญชี</th>
                            <th>มูลค่าสั่งซื้อ</th>
                            <th>ความพร้อมการส่ง</th>
                            <th>สถานะสินค้า</th>
                            <th>การจัดการ</th>
                        </tr>
                    </thead>
                    <tbody id="trackingTableBody">
                        <!-- Filled in JS -->
                    </tbody>
                </table>
            </div>
        </div>

        <div class="card">
            <h4 style="margin-bottom:12px;">รายการแจ้งเคลมสินค้าชำรุด (Claims Log Database)</h4>
            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>เลขที่อ้างอิง PO</th>
                            <th>สินค้า</th>
                            <th>จำนวนชำรุด</th>
                            <th>รายละเอียดสาเหตุเสียหาย</th>
                            <th>วันที่แจ้งเคลม</th>
                            <th>วิธีแก้ไขที่ตกลง</th>
                        </tr>
                    </thead>
                    <tbody id="claimsLogTableBody">
                        <!-- Filled in JS -->
                    </tbody>
                </table>
            </div>
        </div>

        <!-- Receive and Claim Modal -->
        <div id="claimModal" class="modal-overlay">
            <div class="modal">
                <form id="claimSubmitForm">
                    <div class="modal-header">
                        <h3 class="modal-title" id="claimModalTitle">บันทึกรับเข้าสินค้า</h3>
                        <button type="button" class="modal-close">&times;</button>
                    </div>
                    <div class="modal-body">
                        <div class="form-group">
                            <label>รายการสินค้า</label>
                            <input type="text" id="claimItemName" class="form-control-block" readonly>
                        </div>
                        <div class="form-row">
                            <div class="form-group">
                                <label>จำนวนส่งมอบรวมตาม PO</label>
                                <input type="number" id="claimTotalQty" class="form-control-block" readonly>
                            </div>
                            <div class="form-group">
                                <label>จำนวนรับมอบปกติ</label>
                                <input type="number" id="claimAcceptQty" class="form-control-block" min="0" required>
                            </div>
                        </div>
                        
                        <div style="border-top:1px dashed var(--border-color); margin-top:12px; padding-top:12px;">
                            <label style="font-weight:600; color:var(--danger); display:flex; align-items:center; gap:6px;">
                                <i class="lucide-alert-triangle"></i> ตรวจสอบพบสินค้าเสียหายชำรุด (ระบุหากมีเคลม)
                            </label>
                            <div class="form-row" style="margin-top:8px;">
                                <div class="form-group">
                                    <label>จำนวนชำรุดเสียหาย (เคลม)</label>
                                    <input type="number" id="claimDamageQty" class="form-control-block" min="0" value="0">
                                </div>
                                <div class="form-group">
                                    <label>รูปแบบแก้ไขที่เสนอ</label>
                                    <select id="claimSolution" class="form-control-block">
                                        <option value="ส่งสินค้าชิ้นใหม่ทดแทน">ขอจัดส่งสินค้าชิ้นใหม่ทดแทน (Replacement)</option>
                                        <option value="ออกใบลดหนี้ Credit Note">ขอลดราคา / ออกใบลดหนี้ (Credit Note)</option>
                                        <option value="ยกเลิกรายการชำรุด">คืนเงินค่าชำรุดเสียหาย</option>
                                    </select>
                                </div>
                            </div>
                            <div class="form-group">
                                <label>รายละเอียดความชำรุดเสียหาย</label>
                                <textarea id="claimDetails" class="form-control-block" rows="3" placeholder="ระบุเช่น บรรจุภัณฑ์ฉีกขาด, รอยขีดข่วน, ผิดสเปก"></textarea>
                            </div>
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary modal-cancel-btn">ยกเลิก</button>
                        <button type="submit" class="btn btn-primary">บันทึกรับเข้า</button>
                    </div>
                </form>
            </div>
        </div>
    `;
}

function initTrackingModule() {
    renderTrackingTable();
    renderClaimsLogTable();
}

function renderTrackingTable() {
    const tbody = document.getElementById("trackingTableBody");
    if (!tbody) return;

    // Show POs that are approved (ready to track)
    const trackablePOs = state.pos.filter(po => po.status !== "Pending" && po.status !== "Rejected");

    if (trackablePOs.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; color:var(--text-muted);">ไม่มีรายการ PO ที่สามารถตรวจสอบการส่งของได้</td></tr>`;
        return;
    }

    tbody.innerHTML = trackablePOs.map(po => {
        let statusBadge = `<span class="badge badge-secondary">อนุมัติแล้ว</span>`;
        if (po.emailSent) statusBadge = `<span class="badge badge-info">ส่งอีเมลสั่งซัพพลายเออร์แล้ว</span>`;
        if (po.status === "Delivered") statusBadge = `<span class="badge badge-success">รับมอบเสร็จสิ้น</span>`;
        if (po.status === "Claimed") statusBadge = `<span class="badge badge-danger">พบชำรุด/กำลังเคลม</span>`;

        let actionButton = "";
        if (po.status !== "Delivered" && po.status !== "Claimed") {
            actionButton = `<button class="btn btn-success btn-sm" onclick="openReceiveClaimModal('${po.id}')"><i class="lucide-clipboard-check"></i> รับสินค้า / เคลม</button>`;
        } else {
            actionButton = `<span style="font-size:12px; color:var(--text-muted);">บันทึกรับเข้าแล้ว</span>`;
        }

        // Mock delivery transit time progress
        const progress = po.status === "Delivered" ? 100 : (po.status === "Claimed" ? 90 : 65);

        return `
            <tr>
                <td style="font-weight:600;">${po.id}</td>
                <td>${po.supplierName.split(" ")[0]}</td>
                <td><span class="badge badge-info">${po.category}</span></td>
                <td style="font-weight:600;">${formatNumber(po.totalAmount)} บาท</td>
                <td>
                    <div style="display:flex; align-items:center; gap:8px;">
                        <span style="font-size:11px; font-weight:600;">${progress}%</span>
                        <div style="flex:1; max-width:80px; height:6px; background:#ddd; border-radius:3px; overflow:hidden;">
                            <div style="width:${progress}%; height:100%; background:var(--primary-light);"></div>
                        </div>
                    </div>
                </td>
                <td>${statusBadge}</td>
                <td>${actionButton}</td>
            </tr>
        `;
    }).reverse().join("");
}

function renderClaimsLogTable() {
    const tbody = document.getElementById("claimsLogTableBody");
    if (!tbody) return;

    if (state.claims.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; color:var(--text-muted);">ยังไม่มีบันทึกแจ้งเคลมสินค้าชำรุดเสียหาย</td></tr>`;
        return;
    }

    tbody.innerHTML = state.claims.map(c => `
        <tr>
            <td style="font-weight:600; color:var(--danger);">${c.poId}</td>
            <td style="font-weight:600;">${c.itemName}</td>
            <td style="text-align:right; font-weight:700;">${formatNumber(c.damageQty)} ชิ้น</td>
            <td>${c.details}</td>
            <td>${c.date}</td>
            <td><span class="badge badge-warning">${c.solution}</span></td>
        </tr>
    `).reverse().join("");
}

function openReceiveClaimModal(poId) {
    const po = state.pos.find(p => p.id === poId);
    if (!po) return;

    const modal = document.getElementById("claimModal");
    const form = document.getElementById("claimSubmitForm");
    
    modal.style.display = "flex";
    modal.querySelector(".modal-close").onclick = () => modal.style.display = "none";
    modal.querySelector(".modal-cancel-btn").onclick = () => modal.style.display = "none";

    const item = po.items[0]; // Take primary item for mock simpler display
    document.getElementById("claimItemName").value = item.name;
    document.getElementById("claimTotalQty").value = item.qty;
    document.getElementById("claimAcceptQty").value = item.qty;
    document.getElementById("claimAcceptQty").max = item.qty;
    document.getElementById("claimDamageQty").value = 0;
    document.getElementById("claimDamageQty").max = item.qty;
    document.getElementById("claimDetails").value = "";

    // Sync acceptance quantity dynamically
    document.getElementById("claimDamageQty").addEventListener("input", (e) => {
        const damageVal = parseInt(e.target.value) || 0;
        const acceptQty = Math.max(0, item.qty - damageVal);
        document.getElementById("claimAcceptQty").value = acceptQty;
    });

    form.onsubmit = (e) => {
        e.preventDefault();
        const damageVal = parseInt(document.getElementById("claimDamageQty").value) || 0;
        const acceptVal = parseInt(document.getElementById("claimAcceptQty").value) || 0;
        const details = document.getElementById("claimDetails").value;
        const solution = document.getElementById("claimSolution").value;

        if (damageVal + acceptVal !== item.qty) {
            showNotification("danger", "ผลรวมยอดรับมอบสินค้าและยอดชำรุดเสียหายต้องเท่ากับจำนวนใบ PO สั่งซื้อ");
            return;
        }

        if (damageVal > 0) {
            po.status = "Claimed";
            
            // Add to Claims Database
            state.claims.push({
                poId: po.id,
                itemName: item.name,
                damageQty: damageVal,
                details: details || "ตรวจสอบพบชำรุดเสียหายระหว่างขนส่ง",
                solution: solution,
                date: new Date().toISOString().split("T")[0]
            });
            showNotification("danger", `บันทึกการส่งเคลมสินค้าใบ PO ${po.id} จำนวน ${damageVal} ชิ้น ไปยังซัพพลายเออร์สำเร็จ`);
        } else {
            po.status = "Delivered";
            showNotification("success", `บันทึกรับเข้าคลังสินค้าใบ PO ${po.id} เสร็จสิ้น`);
        }

        saveState();
        modal.style.display = "none";
        
        // Refresh UI
        renderTrackingTable();
        renderClaimsLogTable();
    };
}

// ==========================================================================
// Helper Utility Functions
// ==========================================================================
function formatNumber(num) {
    if (num === undefined || num === null) return "0";
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
