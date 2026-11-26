
// 1. Get HTML elements
const internshipList = document.getElementById("internshipList");
const searchInput = document.getElementById("searchInput");
const domainFilter = document.getElementById("domainFilter");
const modeFilter = document.getElementById("modeFilter");
const detailsDialog = document.getElementById("detailsDialog");
const detailTitle = document.getElementById("detailTitle");
const detailContent = document.getElementById("detailContent");

const applyButton = document.getElementById("applyButton");
const closeDialog = document.getElementById("closeDialog");

const applicationDialog = document.getElementById("applicationDialog");
const applicationForm = document.getElementById("applicationForm");
const closeApplication = document.getElementById("closeApplication");
const formMessage = document.getElementById("formMessage");

let selectedInternship = null;
// 2. Store internship data
let internships = [];

// 3. Load internships from JSON
async function loadInternships() {
    internshipList.textContent = "Loading internships...";

    try {
        const response = await fetch("internships.json");

        if (!response.ok) {
            throw new Error("Unable to load internship data");
        }

        const data = await response.json();

        if (!Array.isArray(data.internships)) {
            throw new Error("Invalid internship data");
        }

        internships = data.internships;
        displayInternships(internships);

    } catch (error) {
        showError();
        console.error("Error loading internships:", error);
    }
}

// 4. Display internship cards
function displayInternships(data) {
    internshipList.replaceChildren();

    if (data.length === 0) {
        const message = document.createElement("p");
        message.className = "message";
        message.textContent =
            "No internships found. Try another search or filter.";
        internshipList.appendChild(message);
        return;
    }

    data.forEach(internship => {

        const card = document.createElement("article");
        card.className = "internship-card";

        const title = document.createElement("h3");
        title.textContent = internship.title;

        const domain = document.createElement("p");
        domain.textContent = "Domain: " + internship.domain;

        const mode = document.createElement("p");
        mode.textContent = "Mode: " + internship.mode;

        const location = document.createElement("p");
        location.textContent = "Location: " + internship.location;

        const openings = document.createElement("p");
        openings.textContent = "Openings: " + internship.openings;

        const skillsContainer = document.createElement("div");
        skillsContainer.className = "skills";

        const skillsTitle = document.createElement("p");
        skillsTitle.textContent = "Skills:";

        internship.skills.forEach(skill => {
            const skillTag = document.createElement("span");
            skillTag.className = "skill";
            skillTag.textContent = skill;
            skillsContainer.appendChild(skillTag);
        });
        const viewButton = document.createElement("button");
viewButton.textContent = "View Details";
viewButton.type = "button";

viewButton.addEventListener("click", () => {
    selectedInternship = internship;

    detailTitle.textContent = internship.title;

    detailContent.textContent =
        "ID: " + internship.id +
        " | Domain: " + internship.domain +
        " | Mode: " + internship.mode +
        " | Location: " + internship.location +
        " | Openings: " + internship.openings +
        " | Skills: " + internship.skills.join(", ");

    detailsDialog.showModal();
});

card.append(title, domain, mode, location, openings, skillsTitle, skillsContainer, viewButton);

        card.append(
            title,
            domain,
            mode,
            location,
            openings,
            skillsTitle,
            skillsContainer
        );

        internshipList.appendChild(card);
    });
}

// 5. Search and filter internships
function filterInternships() {

    const searchText = searchInput.value.toLowerCase().trim();
    const selectedDomain = domainFilter.value;
    const selectedMode = modeFilter.value;

    const filteredData = internships.filter(internship => {

        const matchesSearch = internship.title
            .toLowerCase()
            .includes(searchText);

        const matchesDomain =
            selectedDomain === "all" ||
            internship.domain === selectedDomain;

        const matchesMode =
            selectedMode === "all" ||
            internship.mode === selectedMode;

        return matchesSearch && matchesDomain && matchesMode;
    });

    displayInternships(filteredData);
}

// 6. Show error message
function showError() {

    internshipList.replaceChildren();

    const message = document.createElement("p");
    message.className = "message error";
    message.textContent = "Unable to load internships. Please try again.";

    const retryButton = document.createElement("button");
    retryButton.textContent = "Retry";
    retryButton.type = "button";
    retryButton.addEventListener("click", loadInternships);

    internshipList.append(message, retryButton);
}

// 7. Add event listeners
searchInput.addEventListener("input", filterInternships);
domainFilter.addEventListener("change", filterInternships);
modeFilter.addEventListener("change", filterInternships);

// 8. Start the application
loadInternships();
applyButton.addEventListener("click", () => {
    detailsDialog.close();
    applicationForm.reset();
    formMessage.textContent = "";
    applicationDialog.showModal();
});

closeDialog.addEventListener("click", () => {
    detailsDialog.close();
});

closeApplication.addEventListener("click", () => {
    applicationDialog.close();
});
applicationForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("applicantName").value.trim();
    const email = document.getElementById("applicantEmail").value.trim();
    const resume = document.getElementById("resumeUrl").value.trim();

    if (!name || !email || !resume) {
        formMessage.textContent = "Please fill in all fields.";
        return;
    }

    if (!selectedInternship) {
        formMessage.textContent = "Please select an internship first.";
        return;
    }

    formMessage.textContent =
        "Application submitted successfully for " + selectedInternship.title + "!";

    applicationForm.reset();
});