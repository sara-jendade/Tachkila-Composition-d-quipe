const STORE_KEY = "tachkila:v2";
const LEGACY_KEY = "joueurs";

const ROLES = {
    GB: { label: "Gardien", short: "GB", hex: "#cef81b" },
    DEF: { label: "Défenseur", short: "DEF", hex: "#ffffff" },
    MIL: { label: "Milieu", short: "MIL", hex: "#c9c9c9" },
    ATT: { label: "Attaquant", short: "ATT", hex: "#8f8f8f" }
};

const SLOT_INFO = {
    GK: { short: "G", label: "Gardien", role: "GB" },
    LB: { short: "DG", label: "Latéral gauche", role: "DEF" },
    LCB: { short: "DCG", label: "Défenseur central gauche", role: "DEF" },
    RCB: { short: "DCD", label: "Défenseur central droit", role: "DEF" },
    RB: { short: "DD", label: "Latéral droit", role: "DEF" },
    LCB3: { short: "DCG", label: "Défenseur central gauche", role: "DEF" },
    CB3: { short: "DC", label: "Défenseur central", role: "DEF" },
    RCB3: { short: "DCD", label: "Défenseur central droit", role: "DEF" },
    LB5: { short: "PG", label: "Piston gauche", role: "DEF" },
    LCB5: { short: "DCG", label: "Défenseur central gauche", role: "DEF" },
    CB5: { short: "DC", label: "Défenseur central", role: "DEF" },
    RCB5: { short: "DCD", label: "Défenseur central droit", role: "DEF" },
    RB5: { short: "PD", label: "Piston droit", role: "DEF" },
    DM: { short: "MDF", label: "Milieu défensif", role: "MIL" },
    DM1: { short: "MDF", label: "Milieu défensif gauche", role: "MIL" },
    DM2: { short: "MDF", label: "Milieu défensif droit", role: "MIL" },
    CM1: { short: "MCG", label: "Milieu central gauche", role: "MIL" },
    CM2: { short: "MCD", label: "Milieu central droit", role: "MIL" },
    LM: { short: "MG", label: "Milieu gauche", role: "MIL" },
    RM: { short: "MD", label: "Milieu droit", role: "MIL" },
    AM: { short: "MOC", label: "Meneur de jeu", role: "MIL" },
    LW: { short: "AG", label: "Ailier gauche", role: "ATT" },
    RW: { short: "AD", label: "Ailier droit", role: "ATT" },
    ST: { short: "BU", label: "Buteur", role: "ATT" },
    ST1: { short: "BU", label: "Buteur gauche", role: "ATT" },
    ST2: { short: "BU", label: "Buteur droit", role: "ATT" }
};

const SLOT_POS = {
    GK: [50, 90], LB: [15, 72], LCB: [36, 76], RCB: [64, 76], RB: [85, 72],
    LCB3: [29, 76], CB3: [50, 79], RCB3: [71, 76],
    LB5: [10, 69], LCB5: [30, 78], CB5: [50, 80], RCB5: [70, 78], RB5: [90, 69],
    DM: [50, 62], DM1: [38, 63], DM2: [62, 63],
    CM1: [37, 52], CM2: [63, 52], LM: [16, 48], RM: [84, 48], AM: [50, 39],
    LW: [17, 28], RW: [83, 28], ST: [50, 18], ST1: [40, 21], ST2: [60, 21]
};

const FORMATIONS = {
    "4-4-2": {
        label: "4-4-2", style: "Classique",
        slots: ["GK", "LB", "LCB", "RCB", "RB", "LM", "CM1", "CM2", "RM", "ST1", "ST2"]
    },
    "4-3-3": {
        label: "4-3-3", style: "Offensif",
        slots: ["GK", "LB", "LCB", "RCB", "RB", "DM", "CM1", "CM2", "LW", "ST", "RW"]
    },
    "4-2-3-1": {
        label: "4-2-3-1", style: "Équilibré",
        slots: ["GK", "LB", "LCB", "RCB", "RB", "DM1", "DM2", "LM", "AM", "RM", "ST"]
    },
    "3-5-2": {
        label: "3-5-2", style: "Pressing",
        slots: ["GK", "LCB3", "CB3", "RCB3", "LM", "CM1", "DM", "CM2", "RM", "ST1", "ST2"]
    },
    "5-3-2": {
        label: "5-3-2", style: "Défensif",
        slots: ["GK", "LB5", "LCB5", "CB5", "RCB5", "RB5", "CM1", "DM", "CM2", "ST1", "ST2"]
    },
    "4-1-4-1": {
        label: "4-1-4-1", style: "Contrôle",
        slots: ["GK", "LB", "LCB", "RCB", "RB", "DM", "LM", "CM1", "CM2", "RM", "ST1"]
    }
};

const LEGACY_SLOTS = {
    GB: "GK", DG: "LB", DC1: "LCB", DC2: "RCB", DD: "RB",
    MG: "LM", MC1: "CM1", MC2: "CM2", MD: "RM",
    BU1: "ST1", BU2: "ST2"
};

const LEGACY_ROLES = {
    GB: "GB", DEF: "DEF", MIL: "MIL", ATT: "ATT",
    Gardien: "GB", "Défenseur": "DEF", Milieu: "MIL", Attaquant: "ATT"
};

const PITCH_SVG = `
<g fill="none" stroke="currentColor" stroke-width="2.6">
    <rect x="14" y="14" width="652" height="1022" rx="4" />
    <line x1="14" y1="525" x2="666" y2="525" />
    <circle cx="340" cy="525" r="76" />
    <circle cx="340" cy="525" r="3.2" fill="currentColor" stroke="none" />
    <rect x="160" y="14" width="360" height="142" rx="2" />
    <rect x="160" y="894" width="360" height="142" rx="2" />
    <rect x="255" y="14" width="170" height="56" rx="2" />
    <rect x="255" y="980" width="170" height="56" rx="2" />
    <circle cx="340" cy="115" r="3" fill="currentColor" stroke="none" />
    <circle cx="340" cy="935" r="3" fill="currentColor" stroke="none" />
    <path d="M 283 156 Q 340 196 397 156" />
    <path d="M 283 894 Q 340 854 397 894" />
    <path d="M 14 44 A 30 30 0 0 1 44 14" />
    <path d="M 666 44 A 30 30 0 0 0 636 14" />
    <path d="M 14 1006 A 30 30 0 0 0 44 1036" />
    <path d="M 666 1006 A 30 30 0 0 1 636 1036" />
</g>`;

const ICONS = {
    success: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m5 13 4 4L19 7" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    error: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M12 8v5m0 4h.01" stroke-linecap="round"/><circle cx="12" cy="12" r="9"/></svg>`,
    info: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M12 11v5m0-8h.01" stroke-linecap="round"/><circle cx="12" cy="12" r="9"/></svg>`,
    x: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m6 6 12 12M18 6 6 18" stroke-linecap="round"/></svg>`,
    edit: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M12 20h9" stroke-linecap="round"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    trash: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M6 7l1 13a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-13" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    user: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0" stroke-linecap="round"/></svg>`,
    users: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="9" cy="8" r="3.4"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0" stroke-linecap="round"/><path d="M16 5.2a3.4 3.4 0 0 1 0 6.4M18 14.4a6.5 6.5 0 0 1 3.5 5.6" stroke-linecap="round"/></svg>`,
    clipboard: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="5" y="4" width="14" height="17" rx="2.5"/><path d="M9 4V3h6v1M9 10h6M9 14h6" stroke-linecap="round"/></svg>`
};

const $ = (selector) => document.querySelector(selector);
const els = {
    teamName: $("#team-name"),
    formationSelect: $("#formation-select"),
    addBtn: $("#ouvrir"),
    shareBtn: $("#share-btn"),
    exportBtn: $("#export-btn"),
    pitch: $("#pitch"),
    pitchFormation: $("#pitch-formation"),
    pitchStarters: $("#pitch-starters"),
    railXi: $("#rail-xi"),
    railLineup: $("#rail-lineup"),
    railBalance: $("#rail-balance"),
    railTip: $("#rail-tip"),
    autoBtn: $("#auto-btn"),
    clearBtn: $("#vider"),
    selectionHint: $("#selection-hint"),
    hintName: $("#hint-name"),
    hintCopy: $("#hint-copy"),
    hintCancel: $("#hint-cancel"),
    benchPanel: $("[data-drop-bench]"),
    benchList: $("#bench-list"),
    benchCount: $("#bench-count"),
    search: $("#search"),
    searchClear: $("#search-clear"),
    searchWrap: $(".search-wrap"),
    squadList: $("#liste-joueurs"),
    squadCount: $("#squad-count"),
    statTotal: $("#stat-total"),
    statStarters: $("#stat-starters"),
    statBench: $("#stat-bench"),
    xiTrack: $("#xi-track"),
    xiLabel: $("#xi-label"),
    resetSquad: $("#reset-squad"),
    modal: $("#modal"),
    modalTitle: $("#modal-title"),
    modalEyebrow: $("#modal-eyebrow"),
    form: $("#form-joueur"),
    nom: $("#nom"),
    poste: $("#poste"),
    numero: $("#numero"),
    errNom: $("#err-nom"),
    errNumero: $("#err-numero"),
    submitLabel: $("#submit-label"),
    closeModal: $("#fermer"),
    cancelModal: $("#annuler"),
    formPreview: $("#form-preview"),
    previewNumber: $("#preview-number"),
    previewName: $("#preview-name"),
    previewRole: $("#preview-role"),
    confirmModal: $("#confirm-modal"),
    confirmTitle: $("#confirm-title"),
    confirmMessage: $("#confirm-message"),
    confirmOk: $("#confirm-ok"),
    confirmCancel: $("#confirm-cancel"),
    toasts: $("#toasts")
};

const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[char]);

const uid = () => (window.crypto && crypto.randomUUID)
    ? crypto.randomUUID()
    : "p" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

const getPlayer = (id) => state.players.find((player) => player.id === id);
const playerAtSlot = (slotId) => state.players.find((player) => player.slot === slotId);
const slotMeta = (slotId) => {
    if (!SLOT_INFO[slotId] || !SLOT_POS[slotId]) return null;
    return { id: slotId, ...SLOT_INFO[slotId], x: SLOT_POS[slotId][0], y: SLOT_POS[slotId][1] };
};
const slotMap = (formationId) => {
    const map = {};
    (FORMATIONS[formationId] || FORMATIONS["4-4-2"]).slots.forEach((id) => { map[id] = slotMeta(id); });
    return map;
};
const startersCount = () => state.players.filter((player) => player.slot).length;
const badgeRole = (role) => ROLES[role] || ROLES.MIL;

function defaultState() {
    return { teamName: "Mon équipe", formation: "4-4-2", players: [] };
}

function sanitizeState(raw) {
    const next = defaultState();
    if (!raw || typeof raw !== "object") return next;

    if (typeof raw.teamName === "string" && raw.teamName.trim()) {
        next.teamName = raw.teamName.trim().slice(0, 36);
    }
    if (typeof raw.formation === "string" && FORMATIONS[raw.formation]) {
        next.formation = raw.formation;
    }

    const source = Array.isArray(raw.players) ? raw.players : [];
    const usedNumbers = new Set();
    const usedSlots = new Set();
    const availableSlots = slotMap(next.formation);

    source.slice(0, 80).forEach((entry, index) => {
        if (!entry || typeof entry !== "object") return;
        let name = String(entry.nom ?? entry.name ?? "").trim().slice(0, 32);
        if (!name) name = "Joueur " + (index + 1);

        let role = entry.poste;
        if (!ROLES[role]) role = LEGACY_ROLES[role] || "MIL";

        let number = parseInt(entry.number ?? entry.numero, 10);
        if (!Number.isFinite(number) || number < 1 || number > 99) number = index + 1;
        while (usedNumbers.has(number) && number < 99) number += 1;
        usedNumbers.add(number);

        let slot = typeof entry.slot === "string" ? entry.slot : null;
        if (!slot && typeof entry.position === "string") slot = LEGACY_SLOTS[entry.position] || null;
        if (slot && (!availableSlots[slot] || availableSlots[slot].role !== role || usedSlots.has(slot))) {
            slot = null;
        }
        if (slot) usedSlots.add(slot);

        next.players.push({ id: String(entry.id || uid()), nom: name, poste: role, number, slot });
    });

    return next;
}

function loadState() {
    try {
        const saved = localStorage.getItem(STORE_KEY);
        if (saved) return sanitizeState(JSON.parse(saved));
    } catch (error) { /* ignore broken storage */ }

    try {
        const legacy = localStorage.getItem(LEGACY_KEY);
        if (legacy) {
            const rows = JSON.parse(legacy);
            if (Array.isArray(rows) && rows.length) {
                const migrated = sanitizeState({ formation: "4-4-2", players: rows });
                try { localStorage.setItem(STORE_KEY, JSON.stringify(migrated)); } catch (error) { /* ignore */ }
                return migrated;
            }
        }
    } catch (error) { /* ignore */ }

    return defaultState();
}

let state = loadState();
let ui = { selectedId: null, search: "", editingId: null, suppressClick: 0 };
let drag = null;
let confirmResolver = null;
let lastFocus = null;

function persist() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (error) { /* ignore */ }
    document.title = (state.teamName || "Tachkila") + " · Composition";
}

function snapshot() {
    return JSON.stringify(state);
}

function restoreSnapshot(serialized) {
    try { state = JSON.parse(serialized); } catch (error) { return; }
    ui.selectedId = null;
    ui.editingId = null;
    persist();
    syncControls();
    renderAll();
    showToast("Action annulée", { type: "info", duration: 2200 });
}

function showToast(message, options = {}) {
    const { type = "info", action = null, duration = 4200 } = options;

    if (action) {
        els.toasts.querySelectorAll(".toast").forEach((toast) => {
            if (toast.querySelector(".toast-action")) toast.remove();
        });
    }

    const element = document.createElement("div");
    element.className = "toast toast-" + type;
    element.innerHTML = `
        <span class="toast-icon">${ICONS[type] || ICONS.info}</span>
        <div class="toast-body">
            <p class="toast-message">${escapeHTML(message)}</p>
            ${action ? `<button type="button" class="toast-action">${escapeHTML(action.label)}</button>` : ""}
        </div>
        <button type="button" class="toast-close" aria-label="Fermer">${ICONS.x}</button>`;
    els.toasts.appendChild(element);

    while (els.toasts.children.length > 3) {
        els.toasts.firstElementChild.remove();
    }

    requestAnimationFrame(() => element.classList.add("is-visible"));

    let timer = window.setTimeout(dismiss, duration);
    function dismiss() {
        window.clearTimeout(timer);
        element.classList.remove("is-visible");
        element.classList.add("is-leaving");
        window.setTimeout(() => element.remove(), 240);
    }

    element.querySelector(".toast-close").addEventListener("click", dismiss);
    element.addEventListener("mouseenter", () => window.clearTimeout(timer));
    element.addEventListener("mouseleave", () => { timer = window.setTimeout(dismiss, 1800); });

    if (action) {
        element.querySelector(".toast-action").addEventListener("click", () => {
            dismiss();
            action.onClick();
        });
    }
}

function offerUndo(message, serialized, options = {}) {
    showToast(message, {
        type: options.type || "success",
        duration: options.duration || 4600,
        action: { label: "Annuler", onClick: () => restoreSnapshot(serialized) }
    });
}

function syncControls() {
    if (document.activeElement !== els.teamName) els.teamName.value = state.teamName;
    els.formationSelect.value = state.formation;
    const formation = FORMATIONS[state.formation];
    els.pitchFormation.textContent = formation.label + " · " + formation.style;
}

function renderStats() {
    const total = state.players.length;
    const starters = startersCount();
    const bench = total - starters;

    els.statTotal.textContent = total;
    els.statStarters.textContent = starters;
    els.statBench.textContent = bench;
    els.pitchStarters.textContent = starters + "/11";
    els.xiLabel.textContent = starters + "/11";
    els.benchCount.textContent = bench;
    els.squadCount.textContent = ui.search.trim()
        ? `${filteredPlayers().length} / ${total}`
        : String(total);

    Array.from(els.xiTrack.children).forEach((segment, index) => {
        segment.classList.toggle("filled", index < starters);
    });
}

function tokenHTML(player) {
    return `<span class="token" aria-hidden="true">
        <span class="token-number">${player.number}</span>
        <span class="token-name">${escapeHTML(player.nom)}</span>
    </span>`;
}

function emptySlotHTML(slot) {
    return `<span class="slot-empty" aria-hidden="true">
        <span class="slot-plus">+</span>
        <span class="slot-code">${slot.short}</span>
        <span class="slot-label">${escapeHTML(slot.label)}</span>
    </span>`;
}

function renderPitch() {
    const formation = FORMATIONS[state.formation];
    const selected = ui.selectedId ? getPlayer(ui.selectedId) : null;

    const slotsHTML = formation.slots.map((slotId) => {
        const slot = slotMeta(slotId);
        const player = playerAtSlot(slotId);
        const role = ROLES[slot.role];
        const classes = ["slot"];
        if (player) classes.push("is-filled");
        if (player && ui.selectedId === player.id) classes.push("is-selected");
        if (selected && selected.poste === slot.role && (!player || player.id !== selected.id)) classes.push("is-compatible");

        const label = player
            ? `${slot.label} — ${player.nom}, numéro ${player.number}`
            : `${slot.label} — poste libre`;
        const dragAttr = player ? ` data-drag-player="${escapeHTML(player.id)}"` : "";

        return `<button type="button" class="${classes.join(" ")}" data-slot="${slotId}"${dragAttr}
                style="left:${slot.x}%;top:${slot.y}%;--role:${role.hex}"
                aria-label="${escapeHTML(label)}" title="${escapeHTML(slot.label)}">
                ${player ? tokenHTML(player) : emptySlotHTML(slot)}
            </button>`;
    }).join("");

    els.pitch.innerHTML = `
        <svg class="pitch-markings" viewBox="0 0 680 1050" preserveAspectRatio="none" aria-hidden="true">${PITCH_SVG}</svg>
        ${slotsHTML}`;
    els.pitch.classList.toggle("is-empty", startersCount() === 0);
}

function renderBench() {
    const bench = state.players.filter((player) => !player.slot).sort((a, b) => a.number - b.number);

    if (!bench.length) {
        const message = state.players.length
            ? "Tous les joueurs sont sur le terrain."
            : "Le banc est vide. Ajoutez votre premier joueur.";
        els.benchList.innerHTML = `<p class="bench-empty">${ICONS.users}<span>${message}</span></p>`;
        return;
    }

    els.benchList.innerHTML = bench.map((player) => {
        const role = badgeRole(player.poste);
        const selected = ui.selectedId === player.id;
        return `<button type="button" class="bench-chip${selected ? " is-selected" : ""}" style="--role:${role.hex}"
                data-player-id="${escapeHTML(player.id)}" data-drag-player="${escapeHTML(player.id)}"
                aria-pressed="${selected}" aria-label="${escapeHTML(player.nom)}, numéro ${player.number}, ${role.label}">
                <span class="chip-number">${player.number}</span>
                <span class="chip-name">${escapeHTML(player.nom)}</span>
                <span class="chip-role">${role.short}</span>
            </button>`;
    }).join("");
}

function filteredPlayers() {
    const query = ui.search.trim().toLowerCase();
    if (!query) return state.players.slice();
    return state.players.filter((player) => {
        const role = badgeRole(player.poste);
        const slot = player.slot ? slotMeta(player.slot) : null;
        const haystack = [
            player.nom, player.number, role.label, role.short,
            slot ? slot.label : "banc", slot ? slot.short : ""
        ].join(" ").toLowerCase();
        return haystack.includes(query);
    });
}

function playerCardHTML(player) {
    const role = badgeRole(player.poste);
    const slot = player.slot ? slotMeta(player.slot) : null;
    const selected = ui.selectedId === player.id;
    const available = FORMATIONS[state.formation].slots
        .map(slotMeta)
        .filter((item) => item.role === player.poste);

    const options = ['<option value="">Sur le banc</option>'].concat(
        available.map((item) => {
            const occupant = state.players.find((other) => other.slot === item.id && other.id !== player.id);
            const suffix = occupant ? ` — ${escapeHTML(occupant.nom)}` : "";
            return `<option value="${item.id}"${player.slot === item.id ? " selected" : ""}>${item.short} · ${escapeHTML(item.label)}${suffix}</option>`;
        })
    ).join("");

    return `<article class="player-card${selected ? " is-selected" : ""}" style="--role:${role.hex}" data-card-player="${escapeHTML(player.id)}">
        <div class="player-main">
            <button type="button" class="jersey" data-select-player="${escapeHTML(player.id)}" data-drag-player="${escapeHTML(player.id)}"
                title="Glisser sur le terrain" aria-label="Sélectionner ${escapeHTML(player.nom)}">${player.number}</button>
            <div class="min-w-0 flex-1">
                <div class="flex min-w-0 items-center gap-1.5">
                    <h3 class="player-name">${escapeHTML(player.nom)}</h3>
                    ${slot ? `<span class="slot-tag placed">● ${slot.short}</span>` : `<span class="slot-tag">Banc</span>`}
                </div>
                <div class="mt-1 flex min-w-0 items-center gap-1.5">
                    <span class="role-pill">${role.label}</span>
                    ${slot ? `<span class="min-w-0 truncate text-[10.5px] text-neutral-500">${escapeHTML(slot.label)}</span>` : ""}
                </div>
            </div>
            <div class="flex shrink-0 items-center gap-0.5">
                <button type="button" class="icon-btn" data-action="edit" data-id="${escapeHTML(player.id)}"
                    aria-label="Modifier ${escapeHTML(player.nom)}" title="Modifier">${ICONS.edit}</button>
                <button type="button" class="icon-btn icon-btn-danger" data-action="delete" data-id="${escapeHTML(player.id)}"
                    aria-label="Supprimer ${escapeHTML(player.nom)}" title="Supprimer">${ICONS.trash}</button>
            </div>
        </div>
        <div class="slot-select-row">
            <span class="slot-select-label">Position</span>
            <select class="mini-select" data-slot-select="${escapeHTML(player.id)}" aria-label="Position de ${escapeHTML(player.nom)}">${options}</select>
        </div>
    </article>`;
}

function renderSquad() {
    const players = filteredPlayers();
    const scrollTop = els.squadList.scrollTop;

    if (!players.length) {
        const query = ui.search.trim();
        els.squadList.innerHTML = query
            ? `<div class="empty-state">
                    <span class="empty-icon">${ICONS.clipboard}</span>
                    <p class="empty-title">Aucun résultat</p>
                    <p class="empty-copy">Aucun joueur ne correspond à « ${escapeHTML(query)} ».</p>
                    <button type="button" class="btn btn-ghost btn-sm empty-cta" data-clear-search>Effacer la recherche</button>
               </div>`
            : `<div class="empty-state">
                    <span class="empty-icon">${ICONS.users}</span>
                    <p class="empty-title">Votre effectif est vide</p>
                    <p class="empty-copy">Ajoutez vos joueurs, puis glissez-les sur le terrain pour composer votre onze.</p>
                    <button type="button" class="btn btn-primary btn-sm empty-cta" data-add-player>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M12 5v14M5 12h14" stroke-linecap="round"/></svg>
                        Ajouter un joueur
                    </button>
               </div>`;
    } else {
        els.squadList.innerHTML = players.map(playerCardHTML).join("");
    }

    els.squadList.scrollTop = scrollTop;
    els.squadCount.textContent = ui.search.trim()
        ? `${players.length} / ${state.players.length}`
        : String(state.players.length);
}

function renderSelectionHint() {
    const player = ui.selectedId ? getPlayer(ui.selectedId) : null;
    if (!player) {
        els.selectionHint.hidden = true;
        return;
    }
    const role = badgeRole(player.poste);
    els.selectionHint.hidden = false;
    els.hintName.textContent = player.nom + " (#" + player.number + ")";
    els.hintCopy.textContent = `sélectionné · choisissez une position de ${role.label.toLowerCase()}.`;
}

function renderAll() {
    renderStats();
    renderPitch();
    renderRail();
    renderBench();
    renderSquad();
    renderSelectionHint();
    syncControls();
}

function renderRail() {
    const formation = FORMATIONS[state.formation];
    const starters = startersCount();
    els.railXi.textContent = starters + "/11";

    els.railLineup.innerHTML = formation.slots.map((slotId) => {
        const slot = slotMeta(slotId);
        const player = playerAtSlot(slotId);
        const role = ROLES[slot.role];
        const selected = player && ui.selectedId === player.id;
        const classes = ["rail-row"];
        if (selected) classes.push("is-selected");
        if (!player) classes.push("is-empty");
        const label = player
            ? `${player.nom}, numéro ${player.number}, ${slot.label}`
            : `${slot.label} — poste libre`;

        return `<button type="button" class="${classes.join(" ")}" data-rail-slot="${slotId}"${player ? ` data-rail-player="${escapeHTML(player.id)}"` : ""}
                style="--role:${role.hex}" aria-label="${escapeHTML(label)}" title="${escapeHTML(label)}">
                <span class="rail-num">${player ? player.number : slot.short}</span>
                <span class="rail-name">${player ? escapeHTML(player.nom) : escapeHTML(slot.label)}</span>
                <span class="rail-role">${role.short}</span>
            </button>`;
    }).join("");

    const required = { GB: 0, DEF: 0, MIL: 0, ATT: 0 };
    formation.slots.forEach((slotId) => { required[slotMeta(slotId).role] += 1; });

    const filled = { GB: 0, DEF: 0, MIL: 0, ATT: 0 };
    state.players.forEach((player) => {
        if (player.slot && filled[player.poste] !== undefined) filled[player.poste] += 1;
    });

    els.railBalance.innerHTML = Object.entries(ROLES).map(([key, role]) => {
        const need = required[key] || 0;
        const have = filled[key] || 0;
        const percent = need ? Math.min(100, Math.round((have / need) * 100)) : 0;

        return `<div class="rail-balance-row" style="--role:${role.hex}">
                <div class="flex items-center justify-between gap-1">
                    <span class="rail-balance-label"><i aria-hidden="true"></i>${role.short} · ${role.label}</span>
                    <span class="rail-balance-count">${have}/${need}</span>
                </div>
                <div class="rail-bar" role="presentation"><span style="width:${percent}%"></span></div>
            </div>`;
    }).join("");

    const missing = 11 - starters;
    if (!state.players.length) {
        els.railTip.innerHTML = `<strong>Premier pas</strong><span>Ajoutez vos joueurs pour composer votre onze de départ.</span>`;
    } else if (missing > 0) {
        const plural = missing > 1 ? "s" : "";
        els.railTip.innerHTML = `<strong>À compléter</strong><span>${missing} poste${plural} encore libre${plural}. Utilisez « Auto » pour remplir le meilleur onze.</span>`;
    } else {
        els.railTip.innerHTML = `<strong>Onze au complet</strong><span>Tous les postes sont pourvus. Prêt pour le coup d'envoi.</span>`;
    }
}


function refreshSelectionUI() {
    renderPitch();
    renderRail();
    renderBench();
    renderSquad();
    renderSelectionHint();
}

function selectPlayer(playerId) {
    if (!getPlayer(playerId)) return;
    ui.selectedId = ui.selectedId === playerId ? null : playerId;
    refreshSelectionUI();
}

function deselectPlayer() {
    if (!ui.selectedId) return;
    ui.selectedId = null;
    refreshSelectionUI();
}

function shakeSlot(slotId) {
    const elements = [
        els.pitch.querySelector('[data-slot="' + slotId + '"]'),
        els.railLineup.querySelector('[data-rail-slot="' + slotId + '"]')
    ].filter(Boolean);
    elements.forEach((element) => {
        element.classList.remove("is-invalid");
        void element.offsetWidth;
        element.classList.add("is-invalid");
        window.setTimeout(() => element.classList.remove("is-invalid"), 460);
    });
}

function handleSlotClick(slotId) {
    const slot = slotMeta(slotId);
    if (!slot) return;
    const occupant = playerAtSlot(slotId);

    if (ui.selectedId) {
        const selected = getPlayer(ui.selectedId);
        if (!selected) { ui.selectedId = null; refreshSelectionUI(); return; }
        if (occupant && occupant.id === selected.id) { deselectPlayer(); return; }
        assignPlayer(selected.id, slotId);
        return;
    }

    if (occupant) {
        selectPlayer(occupant.id);
        return;
    }

    showToast("Sélectionnez d'abord un joueur dans l'effectif ou sur le banc.", {
        type: "info", duration: 3200
    });
}

function assignPlayer(playerId, slotId) {
    const player = getPlayer(playerId);
    const slot = slotMeta(slotId);
    if (!player || !slot) return false;
    if (!FORMATIONS[state.formation].slots.includes(slotId)) return false;

    if (player.poste !== slot.role) {
        showToast(
            `${player.nom} est ${badgeRole(player.poste).label.toLowerCase()} — ce poste est réservé aux ${badgeRole(slot.role).label.toLowerCase()}s.`,
            { type: "error", duration: 3800 }
        );
        shakeSlot(slotId);
        return false;
    }

    if (player.slot === slotId) {
        ui.selectedId = null;
        refreshSelectionUI();
        return true;
    }

    const before = snapshot();
    const occupant = playerAtSlot(slotId);
    const previousSlot = player.slot;

    if (occupant) {
        occupant.slot = previousSlot || null;
    }
    player.slot = slotId;
    ui.selectedId = null;

    persist();
    renderAll();

    const message = occupant
        ? `${player.nom} ↔ ${occupant.nom} · échange`
        : `${player.nom} placé en ${slot.short} · ${slot.label}`;
    offerUndo(message, before, { duration: 3400 });
    return true;
}

function sendToBench(playerId) {
    const player = getPlayer(playerId);
    if (!player || !player.slot) return;
    const before = snapshot();
    player.slot = null;
    ui.selectedId = null;
    persist();
    renderAll();
    offerUndo(`${player.nom} renvoyé sur le banc`, before, { duration: 3200 });
}

function deletePlayer(playerId) {
    const player = getPlayer(playerId);
    if (!player) return;
    const before = snapshot();
    state.players = state.players.filter((item) => item.id !== playerId);
    if (ui.selectedId === playerId) ui.selectedId = null;
    persist();
    renderAll();
    offerUndo(`${player.nom} supprimé de l'effectif`, before);
}


function rebalanceSlots() {
    const available = slotMap(state.formation);
    const used = new Set();

    state.players.forEach((player) => {
        if (player.slot && (!available[player.slot] || available[player.slot].role !== player.poste || used.has(player.slot))) {
            player.slot = null;
        }
        if (player.slot) used.add(player.slot);
    });

    FORMATIONS[state.formation].slots.forEach((slotId) => {
        if (used.has(slotId)) return;
        const slot = slotMeta(slotId);
        const candidate = state.players
            .filter((player) => !player.slot && player.poste === slot.role)
            .sort((a, b) => a.number - b.number)[0];
        if (candidate) {
            candidate.slot = slotId;
            used.add(slotId);
        }
    });
}

function changeFormation(formationId) {
    if (!FORMATIONS[formationId] || formationId === state.formation) {
        els.formationSelect.value = state.formation;
        return;
    }
    const before = snapshot();
    state.formation = formationId;
    rebalanceSlots();
    ui.selectedId = null;
    persist();
    renderAll();
    const formation = FORMATIONS[formationId];
    offerUndo(
        `Formation ${formation.label} · ${formation.style} · ${startersCount()}/11 titulaires`,
        before,
        { type: "info", duration: 4200 }
    );
}

function autoLineup() {
    if (!state.players.length) {
        showToast("Ajoutez des joueurs avant de composer automatiquement.", { type: "info" });
        return;
    }

    const before = snapshot();
    state.players.forEach((player) => { player.slot = null; });
    const missing = [];

    FORMATIONS[state.formation].slots.forEach((slotId) => {
        const slot = slotMeta(slotId);
        const candidate = state.players
            .filter((player) => !player.slot && player.poste === slot.role)
            .sort((a, b) => a.number - b.number)[0];
        if (candidate) candidate.slot = slotId;
        else missing.push(slot.label);
    });

    ui.selectedId = null;
    persist();
    renderAll();

    const starters = startersCount();
    if (missing.length) {
        const preview = missing.slice(0, 2).join(", ") + (missing.length > 2 ? "…" : "");
        showToast(`${starters}/11 placés · il manque ${missing.length} poste${missing.length > 1 ? "s" : ""} (${preview})`, {
            type: "info", duration: 5200,
            action: { label: "Annuler", onClick: () => restoreSnapshot(before) }
        });
    } else {
        offerUndo(`XI de départ complet en ${state.formation}`, before, { duration: 4600 });
    }
}

function clearLineup() {
    if (!startersCount()) {
        showToast("Aucun joueur sur le terrain pour le moment.", { type: "info", duration: 2600 });
        return;
    }
    const before = snapshot();
    state.players.forEach((player) => { player.slot = null; });
    ui.selectedId = null;
    persist();
    renderAll();
    offerUndo("Formation vidée · tous les joueurs au banc", before);
}

async function resetSquad() {
    if (!state.players.length) {
        showToast("L'effectif est déjà vide.", { type: "info", duration: 2600 });
        return;
    }
    const confirmed = await askConfirm({
        title: "Réinitialiser l'effectif ?",
        message: `Les ${state.players.length} joueurs seront supprimés de cette équipe. Vous pourrez annuler juste après.`,
        confirmLabel: "Tout supprimer",
        danger: true
    });
    if (!confirmed) return;

    const before = snapshot();
    state.players = [];
    ui.selectedId = null;
    persist();
    renderAll();
    offerUndo("Effectif réinitialisé", before);
}


function handleSearchInput() {
    ui.search = els.search.value;
    const hasValue = Boolean(ui.search.trim());
    els.searchClear.hidden = !hasValue;
    els.searchWrap.classList.toggle("has-value", Boolean(ui.search));
    renderSquad();
}

function clearSearch() {
    els.search.value = "";
    ui.search = "";
    els.searchClear.hidden = true;
    els.searchWrap.classList.remove("has-value");
    renderSquad();
    els.search.focus();
}

function openModal(modal, focusTarget) {
    lastFocus = document.activeElement;
    document.querySelectorAll('.modal[data-open="true"]').forEach((open) => {
        open.dataset.open = "false";
        open.setAttribute("aria-hidden", "true");
    });
    modal.dataset.open = "true";
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    window.requestAnimationFrame(() => {
        const target = focusTarget || modal.querySelector("input, select, button");
        if (target) target.focus();
    });
}

function closeModal(modal) {
    modal.dataset.open = "false";
    modal.setAttribute("aria-hidden", "true");
    if (!document.querySelector('.modal[data-open="true"]')) {
        document.body.classList.remove("modal-open");
        if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
        lastFocus = null;
    }
}

function activeModal() {
    return document.querySelector('.modal[data-open="true"]');
}

function trapFocus(event) {
    const modal = activeModal();
    if (!modal) return;
    const focusable = Array.from(modal.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )).filter((element) => element.offsetParent !== null);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
    }
}

function askConfirm({ title, message, confirmLabel = "Confirmer", danger = false }) {
    return new Promise((resolve) => {
        confirmResolver = resolve;
        els.confirmTitle.textContent = title;
        els.confirmMessage.textContent = message;
        els.confirmOk.textContent = confirmLabel;
        els.confirmOk.classList.toggle("btn-danger", Boolean(danger));
        els.confirmOk.classList.toggle("btn-primary", !danger);
        openModal(els.confirmModal, els.confirmCancel);
    });
}

function settleConfirm(value) {
    const resolver = confirmResolver;
    confirmResolver = null;
    closeModal(els.confirmModal);
    if (resolver) resolver(value);
}

function updateFormPreview() {
    const role = badgeRole(els.poste.value || "MIL");
    els.formPreview.style.setProperty("--role", role.hex);
    els.previewNumber.textContent = els.numero.value.trim() || "00";
    els.previewName.textContent = els.nom.value.trim() || "Nom du joueur";
    els.previewRole.textContent = els.poste.value ? role.label : "Poste non défini";
}

function setFieldError(input, target, message) {
    input.classList.add("is-error");
    target.textContent = message;
    target.hidden = false;
}

function clearFormErrors() {
    [els.nom, els.numero].forEach((input) => input.classList.remove("is-error"));
    els.errNom.hidden = true;
    els.errNumero.hidden = true;
}

function openPlayerModal(player = null) {
    ui.editingId = player ? player.id : null;
    els.form.reset();
    clearFormErrors();

    els.modalTitle.textContent = player ? "Modifier le joueur" : "Ajouter un joueur";
    els.modalEyebrow.textContent = player ? "Édition" : "Nouveau joueur";
    els.submitLabel.textContent = player ? "Enregistrer les modifications" : "Ajouter le joueur";

    if (player) {
        els.nom.value = player.nom;
        els.poste.value = player.poste;
        els.numero.value = player.number;
    }
    updateFormPreview();
    openModal(els.modal, els.nom);
}

function closePlayerModal() {
    closeModal(els.modal);
    ui.editingId = null;
}

function submitPlayer(event) {
    event.preventDefault();
    clearFormErrors();

    const name = els.nom.value.trim();
    const role = els.poste.value;
    const number = Number(els.numero.value);
    let valid = true;

    if (name.length < 2) {
        setFieldError(els.nom, els.errNom, "Entrez un nom d'au moins 2 caractères.");
        valid = false;
    }
    if (!ROLES[role]) {
        showToast("Choisissez un poste pour ce joueur.", { type: "error" });
        valid = false;
    }
    if (!Number.isInteger(number) || number < 1 || number > 99) {
        setFieldError(els.numero, els.errNumero, "Le numéro doit être compris entre 1 et 99.");
        valid = false;
    } else {
        const clash = state.players.find((player) => player.number === number && player.id !== ui.editingId);
        if (clash) {
            setFieldError(els.numero, els.errNumero, `Le numéro ${number} est déjà attribué à ${clash.nom}.`);
            valid = false;
        }
    }
    if (!valid) return;

    const before = snapshot();
    const editingId = ui.editingId;

    if (editingId) {
        const player = getPlayer(editingId);
        if (!player) { closePlayerModal(); return; }
        const roleChanged = player.poste !== role;
        player.nom = name;
        player.number = number;
        player.poste = role;
        if (roleChanged && player.slot && slotMeta(player.slot).role !== role) {
            player.slot = null;
        }
        if (player.slot && !FORMATIONS[state.formation].slots.includes(player.slot)) {
            player.slot = null;
        }
        persist();
        renderAll();
        closePlayerModal();
        const note = roleChanged && !player.slot ? " · renvoyé au banc (poste incompatible)" : "";
        offerUndo(`${name} mis à jour${note}`, before);
    } else {
        state.players.push({ id: uid(), nom: name, poste: role, number, slot: null });
        if (ui.search) {
            els.search.value = "";
            ui.search = "";
            els.searchClear.hidden = true;
            els.searchWrap.classList.remove("has-value");
        }
        persist();
        renderAll();
        closePlayerModal();
        offerUndo(`${name} (#${number}) ajouté au banc`, before);
    }
}

function createGhost() {
    const player = getPlayer(drag.id);
    if (!player) return;
    const role = badgeRole(player.poste);
    const ghost = document.createElement("div");
    ghost.className = "drag-ghost";
    ghost.style.setProperty("--role", role.hex);
    ghost.innerHTML = `
        <span class="ghost-number">${player.number}</span>
        <span class="ghost-name">${escapeHTML(player.nom)}</span>
        <span class="ghost-role">${role.short}</span>`;
    document.body.appendChild(ghost);
    drag.ghost = ghost;
    document.body.classList.add("is-dragging");
    els.pitch.querySelectorAll(".slot").forEach((slotEl) => {
        const meta = slotMeta(slotEl.dataset.slot);
        slotEl.classList.add(meta && meta.role === player.poste ? "drop-ok" : "drop-bad");
    });
}

function moveGhost() {
    if (!drag || !drag.ghost) return;
    drag.ghost.style.left = drag.x + "px";
    drag.ghost.style.top = drag.y + "px";
}

function clearDropHighlights() {
    els.pitch.querySelectorAll(".slot").forEach((slotEl) => {
        slotEl.classList.remove("drop-ok", "drop-bad", "is-hovered");
    });
    els.benchPanel.classList.remove("is-drop");
    els.benchList.classList.remove("is-hover");
}

function updateDropHover() {
    els.pitch.querySelectorAll(".slot.is-hovered").forEach((slotEl) => slotEl.classList.remove("is-hovered"));
    els.benchPanel.classList.remove("is-drop");
    els.benchList.classList.remove("is-hover");
    const target = document.elementFromPoint(drag.x, drag.y);
    if (!target) return;
    const slotEl = target.closest(".slot.drop-ok");
    if (slotEl) slotEl.classList.add("is-hovered");
    if (target.closest("[data-drop-bench]")) {
        els.benchPanel.classList.add("is-drop");
        els.benchList.classList.add("is-hover");
    }
}

function cancelDrag() {
    if (drag && drag.ghost) drag.ghost.remove();
    if (drag && drag.active) {
        document.body.classList.remove("is-dragging");
        clearDropHighlights();
        ui.suppressClick = performance.now() + 250;
    }
    drag = null;
}

function onPointerDown(event) {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    if (activeModal()) return;
    const handle = event.target.closest("[data-drag-player]");
    if (!handle) return;
    const player = getPlayer(handle.dataset.dragPlayer);
    if (!player) return;
    drag = {
        id: player.id,
        startX: event.clientX,
        startY: event.clientY,
        x: event.clientX,
        y: event.clientY,
        moved: false,
        active: false,
        ghost: null
    };
}

function onPointerMove(event) {
    if (!drag) return;
    drag.x = event.clientX;
    drag.y = event.clientY;

    if (!drag.moved) {
        const distance = Math.hypot(drag.x - drag.startX, drag.y - drag.startY);
        if (distance < 7) return;
        drag.moved = true;
        drag.active = true;
        createGhost();
        document.getSelection()?.removeAllRanges();
    }

    event.preventDefault();
    moveGhost();
    updateDropHover();
}

function onPointerUp() {
    if (!drag) return;
    if (!drag.active) {
        drag = null;
        return;
    }

    const { id, x, y } = drag;
    const target = document.elementFromPoint(x, y);
    if (drag.ghost) drag.ghost.remove();
    document.body.classList.remove("is-dragging");
    clearDropHighlights();
    drag = null;
    ui.suppressClick = performance.now() + 300;

    if (!target) return;

    if (target.closest("[data-drop-bench]")) {
        if (getPlayer(id)?.slot) sendToBench(id);
        return;
    }
    const slotEl = target.closest(".slot");
    if (slotEl) assignPlayer(id, slotEl.dataset.slot);
}


function encodePayload(payload) {
    const bytes = new TextEncoder().encode(JSON.stringify(payload));
    let binary = "";
    bytes.forEach((byte) => { binary += String.fromCharCode(byte); });
    return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function decodePayload(value) {
    let base64 = value.replace(/-/g, "+").replace(/_/g, "/");
    while (base64.length % 4) base64 += "=";
    const binary = atob(base64);
    const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
    return JSON.parse(new TextDecoder().decode(bytes));
}

async function copyText(text) {
    try {
        if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(text);
            return true;
        }
    } catch (error) { /* fall through */ }

    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "-1000px";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    let copied = false;
    try { copied = document.execCommand("copy"); } catch (error) { copied = false; }
    area.remove();
    return copied;
}

async function shareTeam() {
    const payload = {
        v: 2,
        t: state.teamName,
        f: state.formation,
        p: state.players.map((player) => [player.nom, player.poste, player.number, player.slot || null])
    };
    const url = location.origin + location.pathname + "#eq=" + encodePayload(payload);
    const copied = await copyText(url);
    if (copied) {
        showToast("Lien de partage copié dans le presse-papiers !", { type: "success", duration: 3600 });
    } else {
        window.prompt("Copiez ce lien pour partager votre composition :", url);
    }
}

function importFromHash() {
    if (!location.hash.startsWith("#eq=")) return false;
    try {
        const payload = decodePayload(location.hash.slice(4));
        if (!payload || !Array.isArray(payload.p)) return false;
        const players = payload.p.map((row) => Array.isArray(row)
            ? { nom: row[0], poste: row[1], number: row[2], slot: row[3] }
            : row);
        state = sanitizeState({ teamName: payload.t, formation: payload.f, players });
        return true;
    } catch (error) {
        return false;
    }
}

const ROLE_RGB = {
    GB: "206,248,27",
    DEF: "255,255,255",
    MIL: "201,201,201",
    ATT: "143,143,143"
};

function canvasRound(ctx, x, y, w, h, r) {
    ctx.beginPath();
    if (typeof ctx.roundRect === "function") {
        ctx.roundRect(x, y, w, h, r);
        return;
    }
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
}

function canvasGlow(ctx, cx, cy, radius, color) {
    const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
    gradient.addColorStop(0, color);
    gradient.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = gradient;
    ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);
}

function ellipsize(ctx, text, maxWidth) {
    if (ctx.measureText(text).width <= maxWidth) return text;
    let value = text;
    while (value.length > 1 && ctx.measureText(value + "…").width > maxWidth) {
        value = value.slice(0, -1);
    }
    return value + "…";
}

function drawPitchCanvas(ctx, x, y, w, h) {
    ctx.save();
    canvasRound(ctx, x, y, w, h, 36);
    ctx.clip();

    const base = ctx.createLinearGradient(0, y, 0, y + h);
    base.addColorStop(0, "#1b1b1b");
    base.addColorStop(0.55, "#151515");
    base.addColorStop(1, "#0f0f0f");
    ctx.fillStyle = base;
    ctx.fillRect(x, y, w, h);

    for (let index = 0; index < 10; index += 1) {
        if (index % 2 === 0) {
            ctx.fillStyle = "rgba(255, 255, 255, 0.022)";
            ctx.fillRect(x, y + (h / 10) * index, w, h / 10);
        }
    }

    canvasGlow(ctx, x + w / 2, y, w * 0.9, "rgba(228, 255, 110, 0.10)");

    const pad = 20;
    ctx.strokeStyle = "rgba(248, 248, 248, 0.30)";
    ctx.lineWidth = 3;
    ctx.lineJoin = "round";

    canvasRound(ctx, x + pad, y + pad, w - pad * 2, h - pad * 2, 4);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x + pad, y + h / 2);
    ctx.lineTo(x + w - pad, y + h / 2);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(x + w / 2, y + h / 2, w * 0.112, 0, Math.PI * 2);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(x + w / 2, y + h / 2, 4, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(248, 248, 248, 0.55)";
    ctx.fill();

    const boxW = w * 0.53;
    const boxH = h * 0.135;
    const boxX = x + (w - boxW) / 2;
    ctx.strokeRect(boxX, y + pad, boxW, boxH);
    ctx.strokeRect(boxX, y + h - pad - boxH, boxW, boxH);

    const areaW = w * 0.25;
    const areaH = h * 0.053;
    const areaX = x + (w - areaW) / 2;
    ctx.strokeRect(areaX, y + pad, areaW, areaH);
    ctx.strokeRect(areaX, y + h - pad - areaH, areaW, areaH);

    ctx.beginPath();
    ctx.moveTo(boxX + boxW * 0.22, y + pad + boxH);
    ctx.quadraticCurveTo(x + w / 2, y + pad + boxH + 46, boxX + boxW * 0.78, y + pad + boxH);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(boxX + boxW * 0.22, y + h - pad - boxH);
    ctx.quadraticCurveTo(x + w / 2, y + h - pad - boxH - 46, boxX + boxW * 0.78, y + h - pad - boxH);
    ctx.stroke();

    ctx.restore();

    canvasRound(ctx, x, y, w, h, 36);
    ctx.strokeStyle = "rgba(228, 255, 110, 0.20)";
    ctx.lineWidth = 2;
    ctx.stroke();
}

function drawToken(ctx, x, y, player, role, radius) {
    const rgb = ROLE_RGB[role] || ROLE_RGB.MIL;

    ctx.save();
    ctx.shadowColor = "rgba(" + rgb + ",0.75)";
    ctx.shadowBlur = 26;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fillStyle = "#0e0e0e";
    ctx.fill();
    ctx.restore();

    const fill = ctx.createLinearGradient(0, y - radius, 0, y + radius);
    fill.addColorStop(0, "rgba(" + rgb + ",0.42)");
    fill.addColorStop(1, "rgba(14, 14, 14, 0.98)");
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();

    ctx.lineWidth = 4;
    ctx.strokeStyle = "rgba(" + rgb + ",1)";
    ctx.stroke();

    ctx.fillStyle = "#fbfbfb";
    ctx.font = '400 ' + Math.round(radius * 0.95) + 'px "Bebas Neue", sans-serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(String(player.number), x, y + 1);

    const name = ellipsize(ctx, player.nom, radius * 3.4);
    ctx.font = '600 17px Inter, sans-serif';
    const textWidth = ctx.measureText(name).width;
    const pillW = textWidth + 26;
    const pillH = 30;
    const pillY = y + radius + 9;

    canvasRound(ctx, x - pillW / 2, pillY, pillW, pillH, pillH / 2);
    ctx.fillStyle = "rgba(6, 6, 6, 0.82)";
    ctx.fill();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.14)";
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.fillStyle = "#f2f2f2";
    ctx.font = '600 17px Inter, sans-serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(name, x, pillY + pillH / 2 + 1);
}

function drawEmptySlot(ctx, x, y, slot, radius) {
    const rgb = ROLE_RGB[slot.role] || ROLE_RGB.MIL;
    ctx.save();
    ctx.setLineDash([7, 7]);
    ctx.lineWidth = 2;
    ctx.strokeStyle = "rgba(" + rgb + ",0.45)";
    ctx.beginPath();
    ctx.arc(x, y, radius * 0.7, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = "rgba(" + rgb + ",0.9)";
    ctx.font = '400 17px "Bebas Neue", sans-serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(slot.short, x, y + 1);
}

async function exportImage() {
    if (els.exportBtn.disabled) return;
    els.exportBtn.disabled = true;

    try {
        if (document.fonts) {
            await Promise.race([
                Promise.allSettled([
                    document.fonts.load('400 80px "Bebas Neue"'),
                    document.fonts.load('600 18px "Inter"'),
                    document.fonts.load('700 14px "Inter"')
                ]),
                new Promise((resolve) => window.setTimeout(resolve, 1400))
            ]);
        }

        const W = 1080;
        const H = 1920;
        const canvas = document.createElement("canvas");
        canvas.width = W;
        canvas.height = H;
        const ctx = canvas.getContext("2d");

        const background = ctx.createLinearGradient(0, 0, W, H);
        background.addColorStop(0, "#0b0b0b");
        background.addColorStop(0.55, "#0a0a0a");
        background.addColorStop(1, "#060606");
        ctx.fillStyle = background;
        ctx.fillRect(0, 0, W, H);

        canvasGlow(ctx, 120, 90, 640, "rgba(206, 248, 27, 0.20)");
        canvasGlow(ctx, 1050, 430, 540, "rgba(165, 165, 165, 0.10)");

        // Logo mark
        const markX = 90;
        const markY = 82;
        const markSize = 66;
        const markGradient = ctx.createLinearGradient(markX, markY, markX + markSize, markY + markSize);
        markGradient.addColorStop(0, "#cef81b");
        markGradient.addColorStop(1, "#9fbf14");
        canvasRound(ctx, markX, markY, markSize, markSize, 19);
        ctx.fillStyle = markGradient;
        ctx.fill();
        ctx.strokeStyle = "#0b0b0b";
        ctx.lineWidth = 7;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(markX + 19, markY + 21);
        ctx.lineTo(markX + 47, markY + 21);
        ctx.moveTo(markX + 33, markY + 21);
        ctx.lineTo(markX + 33, markY + 48);
        ctx.stroke();

        ctx.textAlign = "left";
        ctx.textBaseline = "alphabetic";
        ctx.fillStyle = "#fafafa";
        ctx.font = '400 36px "Bebas Neue", sans-serif';
        ctx.fillText("TACHKILA", markX + markSize + 20, markY + 32);
        ctx.fillStyle = "#909090";
        ctx.font = '700 12px Inter, sans-serif';
        ctx.fillText("T E A M   B U I L D E R", markX + markSize + 22, markY + 54);

        // Formation pill
        const formation = FORMATIONS[state.formation];
        const pillText = formation.label + "  ·  " + formation.style;
        ctx.font = '600 18px Inter, sans-serif';
        const pillW = ctx.measureText(pillText).width + 44;
        const pillX = W - 90 - pillW;
        const pillY = 96;
        canvasRound(ctx, pillX, pillY, pillW, 40, 20);
        ctx.fillStyle = "rgba(206, 248, 27, 0.12)";
        ctx.fill();
        ctx.strokeStyle = "rgba(206, 248, 27, 0.34)";
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.fillStyle = "#e4ff6e";
        ctx.textAlign = "left";
        ctx.textBaseline = "middle";
        ctx.fillText(pillText, pillX + 22, pillY + 21);

        // Team name
        const teamName = (state.teamName || "Mon équipe").toUpperCase();
        let teamSize = 82;
        ctx.font = '400 ' + teamSize + 'px "Bebas Neue", sans-serif';
        while (ctx.measureText(teamName).width > 880 && teamSize > 38) {
            teamSize -= 3;
            ctx.font = '400 ' + teamSize + 'px "Bebas Neue", sans-serif';
        }
        ctx.fillStyle = "#f7f7f7";
        ctx.textAlign = "left";
        ctx.textBaseline = "alphabetic";
        ctx.fillText(teamName, 90, 258);

        ctx.fillStyle = "#cef81b";
        ctx.font = '700 14px Inter, sans-serif';
        if ("letterSpacing" in ctx) ctx.letterSpacing = "2.5px";
        ctx.fillText(
            "FORMATION " + formation.label + "  ·  " + startersCount() + "/11 TITULAIRES",
            92, 298
        );
        if ("letterSpacing" in ctx) ctx.letterSpacing = "0px";

        // Pitch
        const pitchX = 90;
        const pitchY = 336;
        const pitchW = 900;
        const pitchH = Math.round(900 * 105 / 68);
        drawPitchCanvas(ctx, pitchX, pitchY, pitchW, pitchH);

        const tokenRadius = 41;
        const slotRadius = 41;
        formation.slots.forEach((slotId) => {
            const slot = slotMeta(slotId);
            const px = pitchX + (slot.x / 100) * pitchW;
            const py = pitchY + (slot.y / 100) * pitchH;
            const player = playerAtSlot(slotId);
            if (player) drawToken(ctx, px, py, player, slot.role, tokenRadius);
            else drawEmptySlot(ctx, px, py, slot, slotRadius);
        });

        // Footer
        ctx.strokeStyle = "rgba(161, 161, 161, 0.15)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(90, 1794);
        ctx.lineTo(990, 1794);
        ctx.stroke();

        ctx.fillStyle = "#818181";
        ctx.font = '600 14px Inter, sans-serif';
        ctx.textAlign = "left";
        ctx.textBaseline = "alphabetic";
        ctx.fillText("TACHKILA  ·  TEAM BUILDER", 90, 1828);
        ctx.textAlign = "right";
        ctx.fillText(
            "Composition du " + new Date().toLocaleDateString("fr-FR"),
            990, 1828
        );

        const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
        if (!blob) throw new Error("PNG generation failed");

        const slug = (state.teamName || "composition")
            .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
            .replace(/[^a-zA-Z0-9]+/g, "-")
            .replace(/^-+|-+$/g, "").toLowerCase() || "composition";

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = "tachkila-" + slug + ".png";
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.setTimeout(() => URL.revokeObjectURL(url), 5000);

        showToast("Composition exportée en image ✨", { type: "success", duration: 3600 });
    } catch (error) {
        showToast("Impossible de générer l'image. Réessayez.", { type: "error" });
    } finally {
        els.exportBtn.disabled = false;
    }
}

function onPitchClick(event) {
    if (performance.now() < ui.suppressClick) return;
    const slotElement = event.target.closest("[data-slot]");
    if (!slotElement) {
        if (ui.selectedId) deselectPlayer();
        return;
    }
    handleSlotClick(slotElement.dataset.slot);
}

function onBenchClick(event) {
    if (performance.now() < ui.suppressClick) return;
    const chip = event.target.closest("[data-player-id]");
    if (chip) {
        selectPlayer(chip.dataset.playerId);
        return;
    }
    if (ui.selectedId && event.target.closest("[data-drop-bench]")) {
        sendToBench(ui.selectedId);
    }
}

function onRailClick(event) {
    if (performance.now() < ui.suppressClick) return;
    const row = event.target.closest("[data-rail-slot]");
    if (!row) return;

    if (row.dataset.railPlayer) {
        selectPlayer(row.dataset.railPlayer);
        return;
    }
    if (ui.selectedId) {
        handleSlotClick(row.dataset.railSlot);
        return;
    }
    showToast("Sélectionnez d'abord un joueur pour l'installer ici.", { type: "info", duration: 2200 });
}

function onSquadClick(event) {
    if (performance.now() < ui.suppressClick) return;

    if (event.target.closest("[data-add-player]")) { openPlayerModal(); return; }
    if (event.target.closest("[data-clear-search]")) { clearSearch(); return; }

    const action = event.target.closest("[data-action]");
    if (action) {
        const player = getPlayer(action.dataset.id);
        if (!player) return;
        if (action.dataset.action === "edit") openPlayerModal(player);
        if (action.dataset.action === "delete") deletePlayer(player.id);
        return;
    }

    const selectHandle = event.target.closest("[data-select-player]");
    if (selectHandle) {
        selectPlayer(selectHandle.dataset.selectPlayer);
        return;
    }

    if (event.target.closest("select")) return;
    const card = event.target.closest("[data-card-player]");
    if (card) selectPlayer(card.dataset.cardPlayer);
}

function onSquadChange(event) {
    const select = event.target.closest("[data-slot-select]");
    if (!select) return;
    const player = getPlayer(select.dataset.slotSelect);
    if (!player) return;

    if (!select.value) {
        if (player.slot) sendToBench(player.id);
        return;
    }

    const success = assignPlayer(player.id, select.value);
    if (!success) select.value = player.slot || "";
}

function isTypingTarget(target) {
    if (!target) return false;
    const tag = target.tagName;
    return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || target.isContentEditable;
}

function onGlobalKeydown(event) {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        els.search.focus();
        els.search.select();
        return;
    }
    if (event.key === "/" && !isTypingTarget(event.target)) {
        event.preventDefault();
        els.search.focus();
        return;
    }
    if (event.key === "Tab") {
        trapFocus(event);
        return;
    }
    if (event.key === "Escape") {
        const modal = activeModal();
        if (modal) {
            if (modal === els.confirmModal) settleConfirm(false);
            else closePlayerModal();
            return;
        }
        if (drag) { cancelDrag(); return; }
        if (ui.selectedId) { deselectPlayer(); return; }
    }
}

function bindEvents() {
    // Pitch / bench / squad
    els.pitch.addEventListener("click", onPitchClick);
    els.railLineup.addEventListener("click", onRailClick);
    els.benchList.addEventListener("click", onBenchClick);
    els.squadList.addEventListener("click", onSquadClick);
    els.squadList.addEventListener("change", onSquadChange);

    // Pointer drag
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", cancelDrag);

    // Header
    els.addBtn.addEventListener("click", () => openPlayerModal());
    els.shareBtn.addEventListener("click", shareTeam);
    els.exportBtn.addEventListener("click", exportImage);
    els.autoBtn.addEventListener("click", autoLineup);
    els.clearBtn.addEventListener("click", clearLineup);
    els.resetSquad.addEventListener("click", resetSquad);

    els.formationSelect.addEventListener("change", () => changeFormation(els.formationSelect.value));

    els.teamName.addEventListener("input", () => {
        state.teamName = els.teamName.value.slice(0, 36);
        persist();
    });
    els.teamName.addEventListener("blur", () => {
        if (!state.teamName.trim()) {
            state.teamName = "Mon équipe";
            els.teamName.value = state.teamName;
            persist();
        }
    });

    // Search
    els.search.addEventListener("input", handleSearchInput);
    els.searchClear.addEventListener("click", clearSearch);
    els.search.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            event.stopPropagation();
            clearSearch();
            els.search.blur();
        }
    });

    // Selection hint
    els.hintCancel.addEventListener("click", deselectPlayer);

    // Player modal
    els.closeModal.addEventListener("click", closePlayerModal);
    els.cancelModal.addEventListener("click", closePlayerModal);
    els.modal.querySelector("[data-close-modal]").addEventListener("click", closePlayerModal);
    els.form.addEventListener("submit", submitPlayer);

    els.nom.addEventListener("input", () => {
        els.nom.classList.remove("is-error");
        els.errNom.hidden = true;
        updateFormPreview();
    });
    els.numero.addEventListener("input", () => {
        els.numero.classList.remove("is-error");
        els.errNumero.hidden = true;
        updateFormPreview();
    });
    els.poste.addEventListener("change", updateFormPreview);

    // Confirm modal
    els.confirmOk.addEventListener("click", () => settleConfirm(true));
    els.confirmCancel.addEventListener("click", () => settleConfirm(false));
    els.confirmModal.querySelector("[data-close-confirm]").addEventListener("click", () => settleConfirm(false));

    // Keyboard
    document.addEventListener("keydown", onGlobalKeydown);
}

function init() {
    bindEvents();
    const imported = importFromHash();
    persist();
    renderAll();
    if (imported) {
        history.replaceState(null, "", location.pathname + location.search);
        showToast("Composition importée depuis le lien ✨", { type: "success", duration: 4200 });
    }
}

init();



