interface Character {
  id: string;
  name?: string;
  ki?: string;
  maxKi?: string;
  race?: string;
  gender?: string;
  description?: string;
  image?: string;
  affiliation?: string;
  deletedAt?: string | null;
}



let allCharacters: Character[] = []; // Store fetched characters

// Fetch JSON from local file or server
async function fetchCharacters(): Promise<void> {
  try {
    const response = await fetch("http://localhost:3000/items");
    const data = await response.json();

    let characters: Character[] = [];
    if (Array.isArray(data)) {
      characters = data;
    } else if (data.items && Array.isArray(data.items)) {
      characters = data.items;
    } else {
      console.error("Invalid data format: expected array or 'items' array.");
      return;
    }

    allCharacters = characters
      .filter(c => c.id)
      .sort((a, b) => (a.name ?? "").localeCompare(b.name ?? ""));
    renderCharacters(allCharacters);
  } catch (error) {
    console.error("Error fetching characters:", error);
  }
}

// Render characters on the page
function renderCharacters(characters: Character[]): void {
  const container = document.getElementById("root");
  if (!container) return;

  container.innerHTML = "";
  container.style.display = "grid";
  container.style.gridTemplateColumns = "repeat(auto-fill, minmax(250px, 1fr))";
  container.style.gap = "1rem";

  characters.forEach((c) => {
    const card = document.createElement("div");
    card.style.border = "1px solid #ccc";
    card.style.borderRadius = "10px";
    card.style.padding = "1rem";
    card.style.boxShadow = "0 2px 8px rgba(0,0,0,0.1)";
    card.style.background = "#fff";

    card.innerHTML = `
      <img src="${c.image ?? 'placeholder.png'}" alt="${c.name ?? 'Unknown'}" style="width:100%; border-radius:8px;"/>
      <h2>${c.name ?? "Unknown"}</h2>
      <p><strong>Race:</strong> ${c.race ?? "N/A"}</p>
      <p><strong>Ki:</strong> ${c.ki ?? "N/A"}</p>
      <p><strong>Max Ki:</strong> ${c.maxKi ?? "N/A"}</p>
      <p><strong>Affiliation:</strong> ${c.affiliation ?? "N/A"}</p>
    `;

    container.appendChild(card);
    document.body.style.background = "#95d7ebff";
  });
}

// Search by ID
function searchById(id: string): void {
  const filtered = allCharacters.filter(c => c.id === id);
  renderCharacters(filtered);
}

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  fetchCharacters();

  // Setup search input event
  const searchInput = document.getElementById("searchId") as HTMLInputElement;
  const searchButton = document.getElementById("searchBtn") as HTMLButtonElement;

  if (searchInput && searchButton) {
    searchButton.addEventListener("click", () => {
      searchById(searchInput.value.trim());
    });
  }
});
