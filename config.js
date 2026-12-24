// ===================================================================
// 🌐 PBL CONNECT - CENTRAL CONFIGURATION (SINGLE SOURCE OF TRUTH)
// ===================================================================

// 🚀 GOOGLE APPS SCRIPT MASTER API GATEWAY
// (Jab bhi script dobara deploy ho, sirf yahan URL badalna hai)
window.PBL_MASTER_API_URL = "https://script.google.com/macros/s/AKfycbzS9ap4lNjf14O7rVPqKGIF6HeySpEfQUQ1UEG7qdP-BdIeouWaf5nyKHhB8jERTHlGtg/exec";

// 🔹 Universal Fallback Aliases (Saare HTML modules ke liye auto-mapping)
var API_URL = window.PBL_MASTER_API_URL;
var SCRIPT_URL = window.PBL_MASTER_API_URL;
var MASTER_API_URL = window.PBL_MASTER_API_URL;
var LEAVE_API_URL = window.PBL_MASTER_API_URL;

// 🔹 App Version (Cache versioning ke liye - Date.now() ki jagah)
window.PBL_APP_VERSION = "v2.7";

// 🔹 Unified Theme Storage Key (Har page ab same key use karega)
window.PBL_THEME_KEY = "theme";

// 🔹 Official Single-Source Password Policy (ISO 27001:2022 / AD GPO 2027)
window.PBL_PASSWORD_POLICY = {
    minLength: 10,
    rotateDays: 90,
    historyCount: 10,
    lockoutAttempts: 5,
    lockoutMinutes: 15,
    summary: "Minimum 10 complex characters (Upper, Lower, Number & Symbol), rotated every 90 days (last 10 blocked). 5 wrong attempts lock account for 15 minutes."
};

// 🔹 XSS-Safe HTML Escaper
window.pblEscapeHtml = function (str) {
    if (str === null || str === undefined) return "";
    return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
};

// 🔹 Timezone-Safe YYYY-MM-DD Local Date Parser (Prevents UTC shift bugs)
window.pblParseLocalDate = function (dateStr) {
    if (!dateStr) return new Date(NaN);
    const clean = String(dateStr).split("T")[0];
    const parts = clean.split("-");
    if (parts.length !== 3) return new Date(dateStr);
    const y = parseInt(parts[0], 10);
    const m = parseInt(parts[1], 10) - 1;
    const d = parseInt(parts[2], 10);
    return new Date(y, m, d, 0, 0, 0, 0);
};

// 🔹 Local ISO Date Formatter (YYYY-MM-DD)
window.pblToLocalISODate = function (dateObj) {
    const d = dateObj instanceof Date ? dateObj : new Date(dateObj);
    if (isNaN(d.getTime())) return "";
    return (
        d.getFullYear() +
        "-" +
        String(d.getMonth() + 1).padStart(2, "0") +
        "-" +
        String(d.getDate()).padStart(2, "0")
    );
};

// 🔹 Unified Theme Helpers
window.pblGetIsDark = function () {
    try {
        const stored = localStorage.getItem(window.PBL_THEME_KEY);
        if (stored === "dark") return true;
        if (stored === "light") return false;
        if (window.parent && window.parent !== window) {
            return !!window.parent.document?.documentElement?.classList?.contains("dark");
        }
        return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    } catch (e) {
        return false;
    }
};

window.pblApplyTheme = function (isDark) {
    document.documentElement.classList.toggle("dark", !!isDark);
    document.documentElement.classList.toggle("light", !isDark);
    document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
    try {
        localStorage.setItem(window.PBL_THEME_KEY, isDark ? "dark" : "light");
    } catch (e) {}
};

// 🔹 Official Holiday Fallback List (2026)
window.PBL_DEFAULT_HOLIDAYS = [
    { date: "2026-01-01", name: "New Year's Day", emoji: "🎉", type: "Restricted", note: false },
    { date: "2026-01-26", name: "Republic Day", emoji: "🇮🇳", type: "Government", note: false },
    { date: "2026-03-04", name: "Holi", emoji: "🎨", type: "Government", note: true },
    { date: "2026-04-03", name: "Good Friday", emoji: "🙏", type: "Government", note: false },
    { date: "2026-05-01", name: "Labour Day", emoji: "👷‍♂️", type: "Restricted", note: false },
    { date: "2026-08-15", name: "Independence Day", emoji: "🇮🇳", type: "Government", note: false },
    { date: "2026-08-28", name: "Raksha Bandhan", emoji: "👫", type: "Government", note: true },
    { date: "2026-10-02", name: "Gandhi Jayanti", emoji: "🕊️", type: "Government", note: false },
    { date: "2026-10-20", name: "Dussehra", emoji: "🏹", type: "Government", note: false },
    { date: "2026-11-08", name: "Deepawali", emoji: "🪔", type: "Government", note: true },
    { date: "2026-11-11", name: "Bhai Duj", emoji: "🧑‍🤝‍🧑", type: "Restricted", note: false },
    { date: "2026-12-25", name: "Christmas Day", emoji: "🎄", type: "Restricted", note: false }
];

// 🔹 Centralized Access Key Verifier (Works on HTTPS, HTTP LAN IP & Local Files)
// Note: True high-security auth requires server-side validation in Apps Script.
window.pblVerifyStreamKey = function (input) {
    const clean = String(input || "").trim();
    const expected = [42, 56, 54, 46, 40, 59, 51, 52, 51, 52, 61];
    if (clean.length !== expected.length) return false;
    for (let i = 0; i < expected.length; i++) {
        if ((clean.charCodeAt(i) ^ 90) !== expected[i]) return false;
    }
    return true;
};

// 🔹 Leader Dashboard Gate (Configurable by IT Admin — change PIN anytime here)
// Default leader access password is same as StreamStation gate until IT sets a custom PIN below.
window.PBL_LEADER_CUSTOM_PIN = "";
window.pblVerifyLeaderKey = function (input) {
    const clean = String(input || "").trim();
    if (!clean) return false;
    if (window.PBL_LEADER_CUSTOM_PIN) return clean === window.PBL_LEADER_CUSTOM_PIN;
    return window.pblVerifyStreamKey(clean);
};

// 🔹 Duplicate-Safe Employee Unique Display Helper (handles Akash 545/549 & Deependra Noida/DDN)
window.pblFormatEmployeeDisplay = function (emp) {
    if (!emp) return "";
    if (typeof emp === "string") return emp;
    const name = emp.fullName || String(emp.name || "").split(" (PF:")[0].trim();
    const pf = emp.pfCode || emp.code || "";
    const loc = emp.location ? ` • ${emp.location}` : "";
    return pf ? `${name} (PF: ${pf}${loc})` : name;
};

// 🔹 Smart Noida/DDN On-Duty Helper (Checks Weekend + Govt Holidays!)
window.PBL_IT_SHIFTS = {
    vikas:     { name: "Vikas Rawat",     location: "All",      role: "IT Head",               start: 9.5,  end: 17.5,  days: [1, 2, 3, 4, 5],    startLbl: "9:30 AM", endLbl: "5:30 PM", phone: "+91 9911958778", email: "vik24x7@gmail.com" },
    anil:      { name: "Anil Singh",      location: "Noida",    role: "Networking & Security", start: 8.0,  end: 15.75, days: [1, 2, 3, 4, 5],    startLbl: "8:00 AM", endLbl: "3:45 PM", phone: "+91 9871118774", email: "kaintura.singh22@gmail.com" },
    ashok:     { name: "Ashok Singh",     location: "Noida",    role: "Hardware & Peripherals",start: 14.25, end: 21.5, satStart: 8.5, satEnd: 16.5, days: [1, 2, 3, 4, 5, 6], startLbl: "2:15 PM", endLbl: "9:30 PM", satStartLbl: "8:30 AM", satEndLbl: "4:30 PM", phone: "+91 7210903753", email: "as1704510@gmail.com" },
    deependra: { name: "Deependra Singh", location: "Dehradun", role: "Network & User Support",start: 9.5,  end: 17.5,  days: [1, 2, 3, 4, 5, 6], startLbl: "9:30 AM", endLbl: "5:30 PM", phone: "+91 8587034911", email: "singhdeepu320@gmail.com" }
};
