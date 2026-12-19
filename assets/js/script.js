
/* ========================================
   01. CONFERENCE PROGRAMME DATA
========================================= */

const days = [

    // Day One: Thursday, 27 May 2027
    [
        {
            title: "Opening & welcome",
            desc: "Conference opening and introductory remarks",
            type: "Opening"
        },
        {
            title: "Foundations of space law",
            desc: "International legal frameworks and national space policy",
            type: "Keynote"
        },
        {
            title: "Space governance in Africa",
            desc: "Regional cooperation and regulatory perspectives",
            type: "Panel"
        },
        {
            title: "Networking & discussion",
            desc: "Exchange ideas across disciplines and institutions",
            type: "Networking"
        }
    ],

    // Day Two: Friday, 28 May 2027
    [
        {
            title: "Emerging legal challenges",
            desc: "Responsible space activities and sustainability",
            type: "Keynote"
        },
        {
            title: "Innovation, industry & regulation",
            desc: "Legal considerations for commercial space activities",
            type: "Panel"
        },
        {
            title: "The future of African space law",
            desc: "Practical pathways for collaboration and capacity building",
            type: "Roundtable"
        },
        {
            title: "Closing remarks",
            desc: "Reflections and next steps",
            type: "Closing"
        }
    ]

];


/* ========================================
   02. CONFERENCE PROGRAMME ELEMENTS
========================================= */

const tabs = [
    document.getElementById("day1"),
    document.getElementById("day2")
];

const schedulePanel = document.getElementById("schedule");


/* ========================================
   03. DISPLAY CONFERENCE PROGRAMME
========================================= */

/**
 * Displays the programme for the selected conference day.
 *
 * @param {number} dayIndex - Index of the selected conference day.
 * @param {boolean} shouldFocus - Whether to focus the selected tab.
 */

function showDay(dayIndex, shouldFocus = false) {

    // Ensure the programme elements exist
    if (!schedulePanel || !tabs.every(Boolean) || !days[dayIndex]) {
        return;
    }

    // Update the active tab and accessibility attributes
    tabs.forEach((tab, tabIndex) => {

        const isActive = dayIndex === tabIndex;

        tab.classList.toggle("active", isActive);

        tab.setAttribute(
            "aria-selected",
            String(isActive)
        );

        tab.tabIndex = isActive ? 0 : -1;

    });

    // Associate the schedule panel with the selected tab
    schedulePanel.setAttribute(
        "aria-labelledby",
        tabs[dayIndex].id
    );

    // Generate the programme sessions
    schedulePanel.innerHTML = days[dayIndex]
        .map(session => `

            <article class="session">

                <div class="session-time">
                    Time TBC
                </div>

                <div>
                    <h3>${session.title}</h3>
                    <p>${session.desc}</p>
                </div>

                <span class="session-type">
                    ${session.type}
                </span>

            </article>

        `)
        .join("");

    // Move keyboard focus to the selected tab when required
    if (shouldFocus) {
        tabs[dayIndex].focus();
    }

}


/* ========================================
   04. PROGRAMME TAB EVENT LISTENERS
========================================= */

// Only initialise the programme on pages containing the required elements
if (tabs.every(Boolean) && schedulePanel) {

    tabs.forEach((tab, tabIndex) => {

        // Handle mouse or touch selection
        tab.addEventListener("click", () => {

            showDay(tabIndex);

        });

        // Handle keyboard navigation between conference days
        tab.addEventListener("keydown", event => {

            if (
                event.key === "ArrowRight" ||
                event.key === "ArrowLeft"
            ) {

                event.preventDefault();

                const nextDayIndex = 1 - tabIndex;

                showDay(nextDayIndex, true);

            }

        });

    });

    // Display Day One by default
    showDay(0);

}


/* ========================================
   05. MOBILE NAVIGATION ELEMENTS
========================================= */

const menu = document.getElementById("menu");
const links = document.getElementById("links");


/* ========================================
   06. MOBILE NAVIGATION FUNCTIONALITY
========================================= */

// Only initialise navigation when the required elements exist
if (menu && links) {

    // Toggle the mobile navigation menu
    menu.addEventListener("click", () => {

        const isOpen =
            menu.getAttribute("aria-expanded") === "true";

        // Update the accessibility state
        menu.setAttribute(
            "aria-expanded",
            String(!isOpen)
        );

        // Update the accessible button label
        menu.setAttribute(
            "aria-label",
            isOpen ? "Open navigation" : "Close navigation"
        );

        // Show or hide the navigation links
        links.classList.toggle("open", !isOpen);

    });


    // Close the mobile menu when a navigation link is selected
    links.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            menu.setAttribute("aria-expanded", "false");

            menu.setAttribute(
                "aria-label",
                "Open navigation"
            );

            links.classList.remove("open");

        });

    });

}


/* ========================================
   07. REGISTRATION FORM ELEMENTS
========================================= */

const registrationForm = document.getElementById(
    "registration-form"
);

const confirmationMessage = document.getElementById(
    "confirmation"
);


/* ========================================
   08. REGISTRATION PREVIEW FUNCTIONALITY
========================================= */

// Only initialise the registration preview when the form exists
if (registrationForm) {

    registrationForm.addEventListener("submit", event => {

        // Prevent the form from submitting any information
        event.preventDefault();

        // Clear the registration form fields
        registrationForm.reset();

        // Display the demonstration confirmation message
        if (confirmationMessage) {

            confirmationMessage.hidden = false;

        }

    });

}


/* ========================================
   END OF SCRIPT
========================================= */
