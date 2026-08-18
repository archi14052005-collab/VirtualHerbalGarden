function showBenefit(message) {
    alert(message);
}

// Dark Mode
const darkBtn = document.getElementById("darkBtn");

darkBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");
});

// Search Function
const searchBox = document.getElementById("searchBox");
const cards = document.querySelectorAll(".plant-card");
const notFoundMsg = document.getElementById("notFoundMsg");

searchBox.addEventListener("keyup", function () {
    const value = searchBox.value.toLowerCase().trim();
    let found = false;

    cards.forEach(card => {
        const plantName = card.querySelector("h3").textContent.toLowerCase();

        if (plantName.includes(value)) {
            card.style.display = "block";
            found = true;
        } else {
            card.style.display = "none";
        }
    });

    // If search box is empty
    if (value === "") {
        notFoundMsg.innerHTML = "";
        cards.forEach(card => card.style.display = "block");
        return;
    }

    // If no plant found
    if (!found) {
        notFoundMsg.innerHTML = `
            🌿 Plant <b>${value}</b> not found.<br>
            <a href="https://www.google.com/search?q=${value}+medicinal+plant" target="_blank">
                Search this plant on Google
            </a>
        `;
    } else {
        notFoundMsg.innerHTML = "";
    }
});
// Modal Functions
function openModal(title, img, uses, usage, precautions) {
    document.getElementById("modalTitle").textContent = title;
    document.getElementById("modalImg").src = img;
    document.getElementById("modalUses").textContent = uses;
    document.getElementById("modalUsage").textContent = usage;
    document.getElementById("modalPrecautions").textContent = precautions;

    document.getElementById("plantModal").style.display = "flex";
}

function closeModal() {
    document.getElementById("plantModal").style.display = "none";
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById("plantModal");

    if (event.target === modal) {
        closeModal();
    }
}
// Add New Plant
function addPlant() {
    const name = document.getElementById("plantName").value.trim();
    const benefit = document.getElementById("plantBenefit").value.trim();
    const image = document.getElementById("plantImage").value.trim();

    if (name === "" || benefit === "") {
        alert("Please enter plant name and benefit.");
        return;
    }

    const garden = document.querySelector(".garden");

    const card = document.createElement("div");
    card.className = "card plant-card";

    const imgSrc = image || "https://via.placeholder.com/300x200?text=Plant";

    card.innerHTML = `
        <img src="${imgSrc}" alt="${name}">
        <span class="badge">New</span>
        <h3>${name}</h3>
        <p>${benefit}</p>
        <button onclick="showBenefit('${benefit}')">
            Show Benefit
        </button>
        <button onclick="openModal('${name}','${imgSrc}','${benefit}','Can be used as a medicinal plant.','Use in moderate amounts.')">
            View Details
        </button>
    `;

    garden.appendChild(card);

    // Update counter
    const count = document.querySelectorAll(".plant-card").length;
    document.getElementById("plantCount").textContent = count;

    // Clear form
    document.getElementById("plantName").value = "";
    document.getElementById("plantBenefit").value = "";
    document.getElementById("plantImage").value = "";

    alert(name + " added successfully!");
}