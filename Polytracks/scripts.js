

const websiteForm = document.getElementById("websiteForm");
const websiteGrid = document.getElementById("websiteGrid");

// Your websites
const defaultWebsites = [
    {
        name: "Northstar Apps",
        url: "https://script.google.com/a/macros/northstarcharter.org/s/AKfycbzuhv-wKflC3QgCI_d8xsy90ngRlqgKj-qfICMuzhimGuYwWXFI5tPWwwfjrYk-biJu/exec"
    },
    {
        name: "Northstar",
        url: "https://tastysoup10.github.io/northstar/"
    },
    {
        name: "PolyStar 0.6.3",
        url: "https://tastysoup10.github.io/PolyStar0.6.3/"
    },
    {
        name: "Northstar 0.6.2",
        url: "https://tastysoup10.github.io/northstar0.6.2/"
    },
    {
        name: "Northstar 0.6.3",
        url: "https://tastysoup10.github.io/northstar0.6.3/"
    }
];

// Load saved websites, or use defaults the first time
let websites = JSON.parse(
    localStorage.getItem("websites") || "null"
);

if (websites === null) {
    websites = defaultWebsites;
    saveWebsites();
}

// Display websites
function displayWebsites() {
    websiteGrid.innerHTML = "";

    if (websites.length === 0) {
        websiteGrid.innerHTML =
            '<p class="empty-message">No websites added yet.</p>';
        return;
    }

    websites.forEach((website, index) => {
        const tile = document.createElement("div");
        tile.className = "website-tile";

        const link = document.createElement("a");
        link.href = website.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = website.name;

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-button";
        deleteButton.textContent = "X";

        deleteButton.addEventListener("click", () => {
            websites.splice(index, 1);
            saveWebsites();
            displayWebsites();
        });

        tile.appendChild(link);
        tile.appendChild(deleteButton);
        websiteGrid.appendChild(tile);
    });
}

// Save websites
function saveWebsites() {
    localStorage.setItem("websites", JSON.stringify(websites));
}

// Add a website
websiteForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("siteName").value.trim();
    const url = document.getElementById("siteURL").value.trim();

    if (!name || !url) return;

    websites.push({ name, url });

    saveWebsites();
    displayWebsites();
    websiteForm.reset();
});

// Initial display
displayWebsites();
