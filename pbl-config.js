// ==========================================
// 🚀 PBL CENTRAL CONFIGURATION (v4.1)
// ==========================================
const PBL_APP_VERSION = "v4.1";
window.PBL_MASTER_API_URL = "https://script.google.com/macros/s/AKfycbzS9ap4lNjf14O7rVPqKGIF6HeySpEfQUQ1UEG7qdP-BdIeouWaf5nyKHhB8jERTHlGtg/exec";
// Apne hosted portal ka base URL yahan set karein (Email buttons / deep-links ke liye)
window.PBL_PORTAL_BASE_URL = (typeof location !== 'undefined' && location.protocol.startsWith('http'))
    ? location.href.substring(0, location.href.lastIndexOf('/') + 1)
    : "https://your-portal-domain.com/";

// Global Fallbacks for all pages
var API_URL = window.PBL_MASTER_API_URL;
var SCRIPT_URL = window.PBL_MASTER_API_URL;

// Shared IT Team Shift Roster (Single Source of Truth across Dashboard & Leave Tracker)
window.PBL_STAFF_ROSTER = [
    { name: 'Vikas Rawat',     role: 'Head of IT',       shift: 'General Shift', start: '09:30', end: '17:30', avatar: 'VR', color: 'bg-rose-500',    loc: 'Global',   is5Day: true },
    { name: 'Anil Singh',      role: 'Sr. Network Eng.', shift: 'Morning Shift', start: '08:00', end: '15:45', avatar: 'AS', color: 'bg-blue-500',    loc: 'Noida',    is5Day: true },
    { name: 'Ashok Singh',     role: 'IT Engineer',      shift: 'Evening Shift', start: '14:15', end: '21:30', avatar: 'AS', color: 'bg-emerald-500', loc: 'Noida',    is5Day: false },
    { name: 'Deependra Singh', role: 'IT Engineer',      shift: 'General Shift', start: '09:30', end: '17:30', avatar: 'DS', color: 'bg-violet-500',  loc: 'Dehradun', is5Day: false }
];

// Global Helpers (Safe Auth, Toast, Sidebar Persistence, ISP Normalization)
window.PBLUtils = {
    getSafeUser() {
        try {
            const raw = sessionStorage.getItem('userData');
            if (!raw) return { name: 'Guest', role: 'Viewer', allowedLocation: 'Noida', location: 'Noida' };
            const parsed = JSON.parse(raw);
            return parsed && parsed.name ? parsed : { name: 'Guest', role: 'Viewer', allowedLocation: 'Noida', location: 'Noida' };
        } catch (e) {
            return { name: 'Guest', role: 'Viewer', allowedLocation: 'Noida', location: 'Noida' };
        }
    },

    getSafeTheme() {
        try {
            return localStorage.getItem('theme') === 'dark' ||
                (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
        } catch (e) { return false; }
    },

    getSidebarCollapsed() {
        try { return localStorage.getItem('pbl_sidebar_collapsed') === '1'; } catch (e) { return false; }
    },

    setSidebarCollapsed(val) {
        try { localStorage.setItem('pbl_sidebar_collapsed', val ? '1' : '0'); } catch (e) {}
    },

    redirectToLogin() {
        const current = (window.location.pathname.split('/').pop() || 'IT_Dashboard.html') + window.location.search;
        const target = 'it-login.html?returnUrl=' + encodeURIComponent(current);
        try { (window.top || window).location.href = target; } catch (e) { window.location.href = target; }
    },

    logout() {
        try {
            sessionStorage.clear();
            localStorage.removeItem('it_last_active');
        } catch (e) {}
        try { (window.top || window).location.href = 'it-login.html?loggedOut=1'; }
        catch (e) { window.location.href = 'it-login.html?loggedOut=1'; }
    },

    getISTNow() {
        const now = new Date();
        const istString = now.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' });
        return new Date(istString);
    },

    normalizeBranch(rawLoc, textBlob = '') {
        const loc = String(rawLoc || '').toLowerCase().trim();
        const blob = String(textBlob || '').toLowerCase();
        if (loc.includes('dehradun') || loc === 'ddn' || /ddn-|ddn\/|dehradun|gstech|gstch|bsnl|stpi leased 4|deependra/i.test(blob)) {
            return 'Dehradun';
        }
        return 'Noida';
    },

    async postJSON(payload) {
        const res = await fetch(window.PBL_MASTER_API_URL, {
            method: 'POST',
            body: JSON.stringify(payload)
        });
        const text = await res.text();
        try {
            return JSON.parse(text);
        } catch (e) {
            return { status: 'error', message: 'Invalid server response' };
        }
    },

    toast(title, message = '', type = 'success') {
        let host = document.getElementById('pbl-global-toasts');
        if (!host) {
            host = document.createElement('div');
            host.id = 'pbl-global-toasts';
            host.className = 'fixed bottom-14 right-4 z-[999999] flex flex-col gap-2 pointer-events-none max-w-[90vw]';
            document.body.appendChild(host);
        }
        const el = document.createElement('div');
        const colors = {
            success: 'border-l-emerald-500 text-emerald-500 fa-circle-check',
            error: 'border-l-rose-500 text-rose-500 fa-circle-xmark',
            warning: 'border-l-amber-500 text-amber-500 fa-triangle-exclamation',
            info: 'border-l-blue-500 text-blue-500 fa-circle-info'
        };
        const c = colors[type] || colors.info;
        const [borderCls, textCls, iconCls] = c.split(' ');
        el.className = `pointer-events-auto flex items-center gap-3 p-3.5 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-white/10 border-l-4 ${borderCls} w-72 sm:w-80 transition-all duration-300 translate-y-2 opacity-0`;
        el.innerHTML = `<i class="fa-solid ${iconCls} ${textCls} text-lg shrink-0"></i><div class="min-w-0 flex-1"><div class="font-bold text-xs text-slate-800 dark:text-white leading-tight truncate">${String(title).replace(/</g, '&lt;')}</div>${message ? `<div class="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">${String(message).replace(/</g, '&lt;')}</div>` : ''}</div>`;
        host.appendChild(el);
        requestAnimationFrame(() => { el.classList.remove('translate-y-2', 'opacity-0'); });
        setTimeout(() => {
            el.classList.add('translate-y-2', 'opacity-0');
            setTimeout(() => el.remove(), 320);
        }, type === 'error' ? 4200 : 3000);
    },

    async measureRealPing() {
        const start = performance.now();
        try {
            await fetch(window.PBL_MASTER_API_URL + '?action=ping&_t=' + Date.now(), { cache: 'no-store' });
            return Math.max(1, Math.round(performance.now() - start));
        } catch (e) {
            return null;
        }
    }
};
