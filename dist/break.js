var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
let allCharacters = []; // Store fetched characters
// Fetch JSON from local file or server
function fetchCharacters() {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const response = yield fetch("http://localhost:3000/items");
            const data = yield response.json();
            let characters = [];
            if (Array.isArray(data)) {
                characters = data;
            }
            else if (data.items && Array.isArray(data.items)) {
                characters = data.items;
            }
            else {
                console.error("Invalid data format: expected array or 'items' array.");
                return;
            }
            allCharacters = characters
                .filter(c => c.id)
                .sort((a, b) => { var _a, _b; return ((_a = a.name) !== null && _a !== void 0 ? _a : "").localeCompare((_b = b.name) !== null && _b !== void 0 ? _b : ""); });
            renderCharacters(allCharacters);
        }
        catch (error) {
            console.error("Error fetching characters:", error);
        }
    });
}
// Render characters on the page
function renderCharacters(characters) {
    const container = document.getElementById("root");
    if (!container)
        return;
    container.innerHTML = "";
    container.style.display = "grid";
    container.style.gridTemplateColumns = "repeat(auto-fill, minmax(250px, 1fr))";
    container.style.gap = "1rem";
    characters.forEach((c) => {
        var _a, _b, _c, _d, _e, _f, _g;
        const card = document.createElement("div");
        card.style.border = "1px solid #ccc";
        card.style.borderRadius = "10px";
        card.style.padding = "1rem";
        card.style.boxShadow = "0 2px 8px rgba(0,0,0,0.1)";
        card.style.background = "#fff";
        card.innerHTML = `
      <img src="${(_a = c.image) !== null && _a !== void 0 ? _a : 'placeholder.png'}" alt="${(_b = c.name) !== null && _b !== void 0 ? _b : 'Unknown'}" style="width:100%; border-radius:8px;"/>
      <h2>${(_c = c.name) !== null && _c !== void 0 ? _c : "Unknown"}</h2>
      <p><strong>Race:</strong> ${(_d = c.race) !== null && _d !== void 0 ? _d : "N/A"}</p>
      <p><strong>Ki:</strong> ${(_e = c.ki) !== null && _e !== void 0 ? _e : "N/A"}</p>
      <p><strong>Max Ki:</strong> ${(_f = c.maxKi) !== null && _f !== void 0 ? _f : "N/A"}</p>
      <p><strong>Affiliation:</strong> ${(_g = c.affiliation) !== null && _g !== void 0 ? _g : "N/A"}</p>
    `;
        container.appendChild(card);
        document.body.style.background = "#95d7ebff";
    });
}
// Search by ID
function searchById(id) {
    const filtered = allCharacters.filter(c => c.id === id);
    renderCharacters(filtered);
}
// Initialize
document.addEventListener("DOMContentLoaded", () => {
    fetchCharacters();
    // Setup search input event
    const searchInput = document.getElementById("searchId");
    const searchButton = document.getElementById("searchBtn");
    if (searchInput && searchButton) {
        searchButton.addEventListener("click", () => {
            searchById(searchInput.value.trim());
        });
    }
});
export {};
//# sourceMappingURL=break.js.map