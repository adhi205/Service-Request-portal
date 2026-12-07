

// 1. CONNECT JAVASCRIPT WITH HTML ELEMENTS


const requestForm = document.getElementById("requestForm");
console.log("JavaScript is connected!");

requestForm.noValidate = true;

console.log("HTML automatic validation disabled:", requestForm.noValidate);

const requestTitle = document.getElementById("requestTitle");
const description = document.getElementById("description");
const category = document.getElementById("category");
const assetTag = document.getElementById("assetTag");

const priority = document.getElementById("priority");
const targetDate = document.getElementById("targetDate");

const saveDraft = document.getElementById("saveDraft");
const resetBtn = document.getElementById("resetBtn");

const charCount = document.getElementById("charCount");

const summaryCategory = document.getElementById("summaryCategory");
const summaryAsset = document.getElementById("summaryAsset");
const summaryPriority = document.getElementById("summaryPriority");
const summaryDate = document.getElementById("summaryDate");

const impactRadios = document.querySelectorAll(
    'input[name="impact"]'
);

const urgencyRadios = document.querySelectorAll(
    'input[name="urgency"]'
);

const recentTable = document.querySelector(
    ".recent-requests tbody"
);

const draftBadge = document.querySelector(".draft-badge");


// ==========================================
// 2. FORM VALIDATION SETTINGS
// ==========================================

// We will handle validation using JavaScript.

requestForm.noValidate = true;


// ==========================================
// 3. GET SELECTED RADIO BUTTON VALUE
// ==========================================

function getRadioValue(name) {

    const selected = document.querySelector(
        `input[name="${name}"]:checked`
    );

    return selected ? selected.value : "";

}


// ==========================================
// 4. JAVASCRIPT ERROR MESSAGE SYSTEM
// ==========================================


function showError(field, message, isRadio = false) {

    let container;
    let error;

    if (isRadio) {

        container = field.closest(".form-group");
        error = container.querySelector(".js-validation-error");

    } else {

        error = field.nextElementSibling;

        if (!error || !error.classList.contains("js-validation-error")) {
            error = null;
        }

    }

    if (!error) {

        error = document.createElement("div");

        error.className = "js-validation-error";

        error.style.color = "#d93025";
        error.style.fontSize = "13px";
        error.style.marginTop = "5px";

        if (isRadio) {
            container.appendChild(error);
        } else {
            field.insertAdjacentElement("afterend", error);
        }

    }

    error.textContent = message;

    field.setAttribute("aria-invalid", "true");

}


function clearError(field, isRadio = false) {

    let error;

    if (isRadio) {

        const container = field.closest(".form-group");
        error = container.querySelector(".js-validation-error");

    } else {

        error = field.nextElementSibling;

        if (!error || !error.classList.contains("js-validation-error")) {
            error = null;
        }

    }

    if (error) {
        error.remove();
    }

    field.removeAttribute("aria-invalid");

}


function clearAllValidationErrors() {

    document.querySelectorAll(".js-validation-error").forEach(function(error) {

        error.remove();

    });

    document.querySelectorAll('[aria-invalid="true"]').forEach(function(field) {

        field.removeAttribute("aria-invalid");

    });

}



// ==========================================
// 5. REQUEST TITLE VALIDATION
// ==========================================

function validateRequestTitle() {

    const title = requestTitle.value.trim();

    if (title === "") {

        showError(requestTitle, "Please enter a request title.");

        return false;

    }

    else if (title.length < 5) {

        showError(requestTitle, "Request title must contain at least 5 characters.");

        return false;

    }

    else {

        clearError(requestTitle);

        return true;

    }

}


// ==========================================
// 6. DESCRIPTION VALIDATION
// ==========================================

function validateDescription() {

    const text = description.value.trim();

    if (text === "") {

        showError(description, "Please enter a description.");

        return false;

    }

    else if (text.length < 10) {

        showError(description, "Description must contain at least 10 characters.");

        return false;

    }

    else if (description.value.length > 2000) {

        showError(description, "Description cannot exceed 2000 characters.");

        return false;

    }

    else {

        clearError(description);

        return true;

    }

}


// ==========================================
// 7. CATEGORY VALIDATION
// ==========================================

function validateCategory() {

    if (category.value === "") {

        showError(category, "Please select a request category.");

        return false;

    }

    else {

        clearError(category);

        return true;

    }

}


// ==========================================
// 8. ASSET TAG VALIDATION
// ==========================================

function validateAssetTag() {

    if (
        category.value === "Hardware" &&
        assetTag.value.trim() === ""
    ) {

        showError(assetTag, "Please enter the asset tag for Hardware requests.");

        return false;

    }

    else {

        clearError(assetTag);

        return true;

    }

}


// ==========================================
// 9. BUSINESS IMPACT VALIDATION
// ==========================================

function validateImpact() {

    const selectedImpact = getRadioValue("impact");

    if (selectedImpact === "") {

        showError(
            impactRadios[0],
            "Please select the business impact.",
            true
        );

        return false;

    }

    else {

        clearError(impactRadios[0], true);

        return true;

    }

}


// ==========================================
// 10. URGENCY VALIDATION
// ==========================================

function validateUrgency() {

    const selectedUrgency = getRadioValue("urgency");

    if (selectedUrgency === "") {

        showError(
            urgencyRadios[0],
            "Please select the urgency.",
            true
        );

        return false;

    }

    else {

        clearError(urgencyRadios[0], true);

        return true;

    }

}


// ==========================================
// 11. VALIDATE THE COMPLETE FORM
// ==========================================

function validateForm() {

    const validations = [

        validateRequestTitle(),
        validateDescription(),
        validateCategory(),
        validateAssetTag(),
        validateImpact(),
        validateUrgency()

    ];

    if (validations.includes(false)) {

        const fields = [

            requestTitle,
            description,
            category,
            assetTag,
            impactRadios[0],
            urgencyRadios[0]

        ];

        const invalidField = fields.find(function(field, index) {

            return !validations[index];

        });

        if (invalidField) {

            invalidField.focus();

        }

        return false;

    }

    return true;

}


// ==========================================
// 11. CHARACTER COUNTER
// ==========================================

function updateCharacterCount() {

    const length = description.value.length;

    charCount.textContent = length;

}


// ==========================================
// 12. PRIORITY CALCULATION
// ==========================================

function calculatePriority() {

    const impact = getRadioValue("impact");

    const urgency = getRadioValue("urgency");

    if (!impact || !urgency) {

        priority.value = "LOW";

        targetDate.value = "Not calculated";

        targetDate.dataset.isoDate = "";

        updateSummary();

        return;

    }

    const impactScore = {

        individual: 1,
        team: 2,
        work: 3

    };

    const urgencyScore = {

        routine: 1,
        needed: 2,
        immediate: 3

    };

    const score =
        impactScore[impact] * urgencyScore[urgency];

    let calculatedPriority;

    if (score <= 2) {

        calculatedPriority = "LOW";

    }

    else if (score <= 4) {

        calculatedPriority = "NORMAL";

    }

    else if (score <= 6) {

        calculatedPriority = "HIGH";

    }

    else {

        calculatedPriority = "CRITICAL";

    }

    priority.value = calculatedPriority;

    calculateTargetDate(calculatedPriority);

    updateSummary();

}


// ==========================================
// 13. TARGET DATE CALCULATION
// ==========================================

function calculateTargetDate(priorityLevel) {

    const days = {

        LOW: 7,
        NORMAL: 5,
        HIGH: 2,
        CRITICAL: 1

    };

    const date = new Date();
    
    date.setDate(
    date.getDate() + days[priorityLevel]
);

targetDate.dataset.isoDate =
    `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}T00:00:00`;

    date.setDate(
        date.getDate() + days[priorityLevel]
    );

    targetDate.value = date.toLocaleDateString("en-IN", {

        day: "2-digit",
        month: "short",
        year: "numeric"

    });

}


// ==========================================
// 14. LIVE REQUEST SUMMARY
// ==========================================

function updateSummary() {

    summaryCategory.textContent =
        category.value || "Not selected";

    summaryAsset.textContent =
        assetTag.value.trim() || "Not provided";

    summaryPriority.textContent =
        priority.value;

    summaryDate.textContent =
        targetDate.value;

}


// ==========================================
// 15. COLLECT FORM DATA
// ==========================================

function collectRequestData() {

    return {

        title: requestTitle.value.trim(),

        description: description.value.trim(),

        category: category.value,

        assetTag: assetTag.value.trim(),

        impact: getRadioValue("impact"),

        urgency: getRadioValue("urgency"),

        priority: priority.value,

       targetDate: targetDate.dataset.isoDate || null

    };

}


// ==========================================
// 16. SAVE DRAFT USING LOCAL STORAGE
// ==========================================

function saveRequestDraft() {

    const draft = collectRequestData();

    try {

        localStorage.setItem(
            "serviceRequestDraft",
            JSON.stringify(draft)
        );

        if (draftBadge) {

            draftBadge.textContent = "SAVED DRAFT";

        }

        alert("Your draft has been saved successfully!");

    }

    catch (error) {

        alert("Unable to save the draft in this browser.");

        console.error(error);

    }

}


// ==========================================
// 17. LOAD SAVED DRAFT
// ==========================================

function loadRequestDraft() {

    try {

        const savedDraft = localStorage.getItem(
            "serviceRequestDraft"
        );

        if (!savedDraft) {

            return;

        }

        const draft = JSON.parse(savedDraft);

        requestTitle.value = draft.title || "";

        description.value = draft.description || "";

        category.value = draft.category || "";

        assetTag.value = draft.assetTag || "";

        impactRadios.forEach(function(radio) {

            radio.checked = radio.value === draft.impact;

        });

        urgencyRadios.forEach(function(radio) {

            radio.checked = radio.value === draft.urgency;

        });

        updateCharacterCount();

        calculatePriority();

        if (draftBadge) {

            draftBadge.textContent = "SAVED DRAFT";

        }

    }

    catch (error) {

        console.error("Unable to load saved draft:", error);

    }

}


// ==========================================
// 18. ADD REQUEST TO RECENT REQUESTS TABLE
// ==========================================

function addRequestToTable(request) {

    const newRow = recentTable.insertRow(0);

    const requestCell = newRow.insertCell(0);

    const requestId = "SR-" +
        Date.now().toString().slice(-6);

    const strong = document.createElement("strong");

    strong.textContent = requestId;

    const small = document.createElement("small");

    small.textContent = request.title;

    requestCell.appendChild(strong);

    requestCell.appendChild(small);


    // Category

    newRow.insertCell(1).textContent =
        request.category;


    // Priority

    const priorityCell = newRow.insertCell(2);

    const prioritySpan = document.createElement("span");

    prioritySpan.textContent = request.priority;

    prioritySpan.className =
        "priority-" + request.priority.toLowerCase();

    priorityCell.appendChild(prioritySpan);


    // Status

    const statusCell = newRow.insertCell(3);

    const statusSpan = document.createElement("span");

    statusSpan.textContent = "SUBMITTED";

    statusSpan.className = "status-progress";

    statusCell.appendChild(statusSpan);


    // Target date

    newRow.insertCell(4).textContent =
        request.targetDate;

}
async function loadRequests() {

    try {

        const response = await fetch(
            "http://localhost:5297/api/requests"
        );

        if (!response.ok) {
            throw new Error("Failed to load requests");
        }

        const requests = await response.json();
        const tableBody = document.querySelector(".recent-requests tbody");

tableBody.innerHTML = "";
requests.forEach(request => {

    addRequestToTable(request);

});

        console.log("Requests received from Backend:", requests);

    } catch (error) {

        console.error("Error loading requests:", error);

    }

}


// ==========================================
// 19. SUBMIT REQUEST
// ==========================================

requestForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    if (!validateForm()) {

        return;

    }

    const request = collectRequestData();
    try {

    const response = await fetch("http://localhost:5297/api/requests", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(request)

    });

    if (!response.ok) {
        throw new Error("Failed to submit request");
    }

    const savedRequest = await response.json();

    console.log("Saved in Backend:", savedRequest);

} catch (error) {

    console.error("Error:", error);

    alert("Unable to connect to the server.");

    return;

}

    console.log("Submitted Request:", request);

    await loadRequests();

    localStorage.removeItem("serviceRequestDraft");

    if (draftBadge) {

        draftBadge.textContent = "SUBMITTED";

    }

    alert("Your service request has been submitted successfully!");

    console.log("Form submission completed!");

});


// ==========================================
// 20. SAVE DRAFT BUTTON EVENT
// ==========================================

saveDraft.addEventListener("click", function() {

    saveRequestDraft();

});


// ==========================================
// 21. RESET FORM
// ==========================================

requestForm.addEventListener("reset", function() {

    setTimeout(function() {

        requestTitle.setCustomValidity("");

        description.setCustomValidity("");

        category.setCustomValidity("");

        assetTag.setCustomValidity("");

        impactRadios.forEach(function(radio) {

            radio.setCustomValidity("");

        });

        urgencyRadios.forEach(function(radio) {

            radio.setCustomValidity("");

        });

        localStorage.removeItem("serviceRequestDraft");

        updateCharacterCount();

        priority.value = "LOW";

        targetDate.value = "Not calculated";

        updateSummary();

        if (draftBadge) {

            draftBadge.textContent = "DRAFT";

        }

    }, 0);

});


// ==========================================
// 22. LIVE VALIDATION EVENTS
// ==========================================

requestTitle.addEventListener("input", function() {

    validateRequestTitle();

});

description.addEventListener("input", function() {

    validateDescription();

    updateCharacterCount();

});

category.addEventListener("change", function() {

    validateCategory();

    validateAssetTag();

    updateSummary();

});

assetTag.addEventListener("input", function() {

    validateAssetTag();

    updateSummary();

});

impactRadios.forEach(function(radio) {

    radio.addEventListener("change", function() {

        validateImpact();

        calculatePriority();

    });

});

urgencyRadios.forEach(function(radio) {

    radio.addEventListener("change", function() {

        validateUrgency();

        calculatePriority();

    });

});


// ==========================================
// 23. INITIALIZE THE PORTAL
// ==========================================

loadRequestDraft();

updateCharacterCount();

updateSummary();

loadRequests();

console.log("Service Request Portal JavaScript loaded successfully!");
