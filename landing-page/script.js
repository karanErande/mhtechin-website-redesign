// =====================================
// MHTECHIN WORKSPACE PORTAL
// =====================================


// =====================================
// PORTAL DATA
// =====================================

const frequentlyUsed = [

    ["👥", "Chat with Team", "Chat with Project Team members", 10],
    ["🎥", "Meeting Links", "Access your meeting links on server", 7],
    ["◷", "Manage your Shifts", "Clock-in and Clock-out as per shift hours", 5],
    ["👤", "Employee Onboarding", "Employee onboarding resources", 4],
    ["📋", "Submit Timesheet", "Submit your timesheet daily", 3],
    ["✉️", "Employee Emails", "Access your work email on server", 2],
    ["🛡️", "Non Disclosure Agreement", "Company NDA Document", 2],
    ["🪪", "Manage ID Card", "View your employee ID card and request printing", 0],
    ["📄", "Code of Conduct", "Employee Journey", 0]

];


const departments = [

    ["⚙️", "RMG", "Resource Management Group"],
    ["🧮", "Accounts", "Finance modules"],
    ["📢", "Marketing", "Brand and campaigns"],
    ["💻", "Technology", "Tech resources"],
    ["🔀", "Product & Engineering", "Roadmaps and development"],
    ["🚚", "Supply Chain", "Logistics"],
    ["🏭", "Production", "Plant updates"],
    ["🚌", "Transport", "Fleet and schedules"],
    ["💗", "Healthcare", "Health and wellness"],
    ["👥", "HR & People", "HR services"],
    ["🏢", "Facilities", "Workspace services"],
    ["🏨", "Hospitality", "Staff services"],
    ["🧪", "Laboratory", "Testing labs"],
    ["🎬", "Entertainment", "Fun and leisure"]

];


const employeeTools = [

    ["📅", "Holiday Calendar", "Official holidays"],
    ["☑️", "Compensatory Off", "Apply for and manage compensatory leave"],
    ["👥", "My Work Profile", "Profile to share with clients"],
    ["🎓", "Learning", "Learning and development modules"],
    ["🎯", "Client Support", "View client support tickets"],
    ["🎟️", "Employee Tickets", "Helpdesk for employees and contractors"],
    ["💼", "Careers", "Open roles at MHTECHIN"],
    ["👤", "Employee Resignation System", "Employee resignation and clearance"],
    ["📦", "Manage Assets", "Company assets"],
    ["💳", "Payroll", "Salary and payslips"],
    ["📈", "Performance", "Reviews and goals"],
    ["⚖️", "Compliance", "Policies and forms"],
    ["📅", "Leave Management", "Apply and view leaves"],
    ["🏛️", "Bank Details", "Update your salary account"],
    ["📆", "Events", "Company events"],
    ["🛒", "Crm Job", "All services"],
    ["🏷️", "Shopping Coupons", "Employee discounts"],
    ["🪪", "Background Verification", "Employee verification"],
    ["📃", "Experience Letter", "Request experience letter"],
    ["💻", "Request for Laptop", "Laptop request form"],
    ["₹", "Advance Salary", "Apply for advance salary"],
    ["💬", "Feedback", "Employee feedback"],
    ["⚠️", "Complaint", "Submit a complaint"],
    ["📶", "Internet Reimbursement", "Claim internet reimbursement"],
    ["👤", "Client Satisfaction", "Employee verification"],
    ["💬", "Bulk SMS", "Send bulk SMS"],
    ["📧", "Bulk Email", "Send bulk email"],
    ["🗓️", "Client Workspace Booking", "Client book workspace"],
    ["🦺", "Safety Incident Report", "Report safety incidents"],
    ["📑", "SOP Documents", "Standard operating procedures"],
    ["📊", "Production Report", "Daily production report"],
    ["✔️", "Quality Check", "QC report submission"],
    ["📦", "Material Request", "Raw material request"],
    ["👥", "Attendance Issue", "Attendance correction"],
    ["🔄", "Shift Change Request", "Apply for shift change"],
    ["⚙️", "Offer Letter", "Request new asset"],
    ["👨‍💻", "Refer Candidates", "Refer candidates"],
    ["🪑", "Book Office Desk", "First come first serve"]

];


const businessTools = [

    ["🛒", "E-Commerce Dashboard", "Online sales, orders and revenue overview"],
    ["📋", "Product Catalog", "SKU listing, descriptions and media management"],
    ["📦", "Order Fulfillment", "Pick, pack, ship and last-mile tracking"],
    ["↩️", "Returns & Refunds", "RMA processing and reverse logistics"],
    ["⭐", "Customer Reviews", "Ratings, review moderation and sentiment"],
    ["⚡", "Flash Sale Manager", "Limited-time deal configuration and monitoring"],
    ["🔄", "Marketplace Integration", "Amazon, Flipkart, Shopify and multi-channel sync"],
    ["📊", "D2C Analytics", "Direct-to-consumer funnel and CAC insights"],
    ["🛍️", "Shopping Cart Recovery", "Abandoned cart email automation"],
    ["🎁", "Wishlist & Recommendations", "AI-driven product recommendations engine"],
    ["📱", "Digital Payments", "UPI, wallet and payment gateway transactions"],
    ["💰", "Lending Platform", "Loan origination, underwriting and collections"],
    ["🪪", "KYC Verification", "Digital KYC, video KYC and document OCR"],
    ["☂️", "Insurance Tech", "Policy issuance, claims and actuarial analytics"],
    ["📈", "Wealth Management", "Mutual funds, stocks and portfolio tracking"],
    ["🛡️", "Fraud Detection", "Real-time transaction monitoring and alerts"],
    ["💳", "Credit Scoring", "Alternative credit assessment and bureau reports"],
    ["🏦", "Neo Banking", "Digital-only bank operations and customer 360"],
    ["🔨", "Regulatory Reporting", "RBI, SEBI and compliance auto-reporting"],
    ["🔗", "Crypto & Blockchain", "Digital asset custody and blockchain explorer"]

];


// =====================================
// GENERATE PORTAL CARDS
// =====================================

function createCards(data, containerId) {

    const container = document.getElementById(containerId);

    if (!container) return;

    container.innerHTML = "";

    data.forEach(function(item) {

        const card = document.createElement("button");

        card.type = "button";
        card.className = "tool-card";

        const icon = document.createElement("div");
        icon.className = "tool-icon";
        icon.textContent = item[0];

        const heading = document.createElement("h3");
        heading.textContent = item[1];

        const description = document.createElement("p");
        description.textContent = item[2];

        card.appendChild(icon);
        card.appendChild(heading);
        card.appendChild(description);

        if (containerId === "toolsGrid") {

            const usage = document.createElement("small");
            usage.textContent = "🔥 " + item[3];

            card.appendChild(usage);

        } else {

            const usage = document.createElement("small");
            usage.textContent = "www.mhtechin.com";

            card.appendChild(usage);

        }

        card.addEventListener("click", function() {

            openPortal(item[1]);

        });

        container.appendChild(card);

    });

}


// =====================================
// INITIALIZE PORTALS
// =====================================

createCards(frequentlyUsed, "toolsGrid");

createCards(departments, "departmentGrid");

createCards(employeeTools, "employeeGrid");

createCards(businessTools, "businessGrid");


// =====================================
// PORTAL COUNTER
// =====================================

const totalTools =
    frequentlyUsed.length +
    departments.length +
    employeeTools.length +
    businessTools.length;

document.getElementById("toolCount").textContent =
    totalTools + " portal tools available";


// =====================================
// PORTAL CLICK
// =====================================

function openPortal(name) {

    alert(
        name +
        "\n\nPortal selected successfully." +
        "\n\nConnect the official MHTECHIN portal URL to enable access."
    );

}


// =====================================
// SEARCH FUNCTION
// =====================================

const searchInput =
    document.getElementById("searchInput");

const noResults =
    document.getElementById("noResults");


searchInput.addEventListener("input", function() {

    const searchText =
        searchInput.value.toLowerCase().trim();

    const cards =
        document.querySelectorAll(".tool-card");

    let visibleCount = 0;

    cards.forEach(function(card) {

        const cardText =
            card.innerText.toLowerCase();

        if (cardText.includes(searchText)) {

            card.style.display = "flex";
            visibleCount++;

        } else {

            card.style.display = "none";

        }

    });

    noResults.hidden = visibleCount !== 0;

});


// =====================================
// QUICK SEARCH BUTTONS
// =====================================

function quickSearch(keyword) {

    searchInput.value = keyword;

    searchInput.dispatchEvent(
        new Event("input")
    );

    searchInput.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

}


// =====================================
// DARK AND LIGHT MODE
// =====================================

const themeBtn =
    document.getElementById("themeBtn");

themeBtn.addEventListener("click", function() {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {

        themeBtn.textContent = "☀ Light Mode";

    } else {

        themeBtn.textContent = "☾ Midnight Cyber Dark";

    }

});


// =====================================
// INDIA AND USA CLOCK
// =====================================

function updateClocks() {

    const now = new Date();

    document.getElementById("indiaTime").textContent =
        now.toLocaleTimeString("en-IN", {
            timeZone: "Asia/Kolkata",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit"
        });

    document.getElementById("usaTime").textContent =
        now.toLocaleTimeString("en-US", {
            timeZone: "America/New_York",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit"
        });

}

updateClocks();

setInterval(updateClocks, 1000);


// =====================================
// LEADERBOARD
// =====================================

const weeklyLeaders = [

    "🥇 Basak Pramanik",
    "#2 VANDANA MAJJI",
    "#3 ABHISHEK SHELKE",
    "#4 Karan Erande (You)",
    "#5 SUMIT TRIBHUVAN",
    "#6 Pranjal Verma"

];

const dailyLeaders = [

    "🥇 VANDANA MAJJI",
    "#2 Karan Erande (You)",
    "#3 ABHISHEK SHELKE",
    "#4 Basak Pramanik",
    "#5 SUMIT TRIBHUVAN",
    "#6 Pranjal Verma"

];


function showLeaderboard(type, button) {

    const list = document.getElementById(
        "leaderboardList"
    );

    const leaders =
        type === "weekly"
            ? weeklyLeaders
            : dailyLeaders;

    list.innerHTML = "";

    leaders.forEach(function(name) {

        const div = document.createElement("div");

        div.className = "leader";

        div.textContent = name;

        list.appendChild(div);

    });

    document.querySelectorAll(".leader-tabs button")
        .forEach(function(btn) {

            btn.classList.remove("selected");

        });

    button.classList.add("selected");

}


// LOAD DEFAULT LEADERBOARD

showLeaderboard(
    "weekly",
    document.querySelector(".leader-tabs button")
);