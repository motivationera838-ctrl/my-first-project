// =================================
// RESUMEFORGE - BUILDER JAVASCRIPT
// =================================

// 1. Get HTML elements

const fields = [
    "fullName", "jobTitle", "email", "phone",
    "location", "linkedin", "summary",
    "degree", "institute", "eduYear", "grade",
    "experienceTitle", "company", "duration",
    "responsibilities", "skills", "projectName",
    "projectDescription", "certification"
];

const templateSelect = document.getElementById("templateSelect");
const resumePreview = document.getElementById("resume-preview");

// 2. Get form data

function getResumeData() {
    const data = {};

    fields.forEach(id => {
        data[id] = document.getElementById(id).value.trim();
    });

    data.template = templateSelect.value;

    return data;
}

// 3. Update live preview

function updatePreview() {

    const data = getResumeData();

    document.getElementById("previewName").textContent =
        data.fullName || "Your Name";

    document.getElementById("previewTitle").textContent =
        data.jobTitle || "Professional Title";

    document.getElementById("previewEmail").textContent =
        data.email || "Email Address";

    document.getElementById("previewPhone").textContent =
        data.phone || "Phone Number";

    document.getElementById("previewLocation").textContent =
        data.location || "Location";

    document.getElementById("previewLinkedin").textContent =
        data.linkedin;

    document.getElementById("previewSummary").textContent =
        data.summary || "Your professional summary will appear here.";

    document.getElementById("previewDegree").textContent =
        data.degree || "Your Degree";

    document.getElementById("previewInstitute").textContent =
        data.institute || "Institute Name";

    document.getElementById("previewEduYear").textContent =
        data.eduYear;

    document.getElementById("previewGrade").textContent =
        data.grade;

    document.getElementById("previewExperienceTitle").textContent =
        data.experienceTitle || "Job Title";

    document.getElementById("previewCompany").textContent =
        data.company || "Company Name";

    document.getElementById("previewDuration").textContent =
        data.duration;

    document.getElementById("previewResponsibilities").textContent =
        data.responsibilities;

    document.getElementById("previewProjectName").textContent =
        data.projectName || "Project Name";

    document.getElementById("previewProjectDescription").textContent =
        data.projectDescription;

    document.getElementById("previewCertification").textContent =
        data.certification;

    // Skills

    const skillsContainer = document.getElementById("previewSkills");

    skillsContainer.replaceChildren();

    const skillList = data.skills
        .split(",")
        .map(skill => skill.trim())
        .filter(Boolean);

    skillList.forEach(skill => {
        const span = document.createElement("span");
        span.textContent = skill;
        skillsContainer.appendChild(span);
    });

    if (!skillList.length) {
        skillsContainer.textContent = "Your skills will appear here.";
    }

    // Hide empty sections in preview

    const sections = {
        summarySection: data.summary,
        educationSection: data.degree || data.institute,
        experienceSection: data.experienceTitle || data.company,
        skillsSection: data.skills,
        projectSection: data.projectName || data.projectDescription,
        certificationSection: data.certification
    };

    Object.entries(sections).forEach(([id, value]) => {
        document.getElementById(id).style.display =
            value ? "block" : "none";
    });

    // Template switching

    resumePreview.classList.remove(
        "modern", "classic", "creative"
    );

    resumePreview.classList.add(data.template);

    // ATS Score

    calculateATS(data);
}

// 4. ATS Score Calculation

function calculateATS(data) {

    const checks = [
        { value: data.fullName, weight: 15 },
        { value: data.email && data.phone, weight: 15 },
        { value: data.summary, weight: 15 },
        { value: data.degree && data.institute, weight: 15 },
        { value: data.experienceTitle && data.company, weight: 15 },
        { value: data.skills, weight: 15 },
        { value: data.projectName, weight: 5 },
        { value: data.certification, weight: 5 }
    ];

    let score = 0;

    checks.forEach(item => {
        if (item.value) {
            score += item.weight;
        }
    });

    document.getElementById("atsScore").textContent =
        score + "%";

    document.getElementById("progressFill").style.width =
        score + "%";

    let message;

    if (score < 30) {
        message = "Start adding your information to improve your resume.";
    } else if (score < 60) {
        message = "Good start! Add more resume details.";
    } else if (score < 85) {
        message = "Great progress! Complete the remaining sections.";
    } else {
        message = "Excellent! Your resume information is complete.";
    }

    document.getElementById("atsMessage").textContent = message;
}

// 5. Listen to form changes

fields.forEach(id => {

    document.getElementById(id).addEventListener(
        "input",
        updatePreview
    );

});

templateSelect.addEventListener("change", updatePreview);

// 6. Save Resume in LocalStorage

function saveResume() {

    const data = getResumeData();

    try {
        localStorage.setItem(
            "resumeForgeData",
            JSON.stringify(data)
        );

        alert("Resume saved successfully!");

    } catch (error) {
        alert("Unable to save resume in this browser.");
        console.error(error);
    }
}

document.getElementById("saveBtn").addEventListener(
    "click",
    saveResume
);

document.getElementById("saveBtnBottom").addEventListener(
    "click",
    saveResume
);

// 7. Load Saved Resume

function loadResume() {

    try {
        const savedData = localStorage.getItem("resumeForgeData");

        if (savedData) {

            const data = JSON.parse(savedData);

            fields.forEach(id => {
                document.getElementById(id).value =
                    data[id] || "";
            });

            templateSelect.value =
                ["modern", "classic", "creative"].includes(data.template)
                    ? data.template
                    : "modern";
        }

    } catch (error) {
        console.error("Could not load saved resume:", error);
    }

    updatePreview();
}

// 8. Load selected template from Home Page URL

const params = new URLSearchParams(window.location.search);
const selectedTemplate = params.get("template");

if (["modern", "classic", "creative"].includes(selectedTemplate)) {
    templateSelect.value = selectedTemplate;
}

// 9. Download PDF

document.getElementById("downloadBtn").addEventListener(
    "click",
    function() {

        if (!window.html2pdf) {
            alert("PDF library could not load. Please check your internet connection.");
            return;
        }

        updatePreview();

        const element = document.getElementById("resume-preview");

        const options = {
            margin: 0.3,
            filename: "My-Resume.pdf",

            image: {
                type: "jpeg",
                quality: 0.98
            },

            html2canvas: {
                scale: 2,
                useCORS: true
            },

            jsPDF: {
                unit: "in",
                format: "a4",
                orientation: "portrait"
            }
        };

        html2pdf().set(options).from(element).save();
    }
);

// 10. Initialize Builder

// 10. Initialize Builder

loadResume();

if (["modern", "classic", "creative"].includes(selectedTemplate)) {
    templateSelect.value = selectedTemplate;
}

updatePreview();

console.log("ResumeForge Builder is ready!");