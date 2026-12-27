// Add only verified URLs here. Leave either value empty until the real page exists.
const LINKEDIN_PROFILE_URL = "https://www.linkedin.com/in/yaw-owusu-manu-6334a9182/";
const GOOGLE_CALENDAR_BOOKING_URL = "https://calendar.app.google/B5snhUqFHbfWtqTD7";

const menuToggle = document.querySelector(".menu-toggle");
const primaryNavigation = document.querySelector("#primary-navigation");

// Keep the mobile menu's visual and assistive-technology state in sync.
if (menuToggle && primaryNavigation) {
  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    primaryNavigation.classList.toggle("is-open", !isExpanded);
  });

  primaryNavigation.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement && window.matchMedia("(max-width: 700px)").matches) {
      menuToggle.setAttribute("aria-expanded", "false");
      primaryNavigation.classList.remove("is-open");
    }
  });
}

// Activate profile and booking buttons only after their real URLs are configured.
function activateExternalButton(buttonId, statusId, url, readyMessage, inactiveMessage) {
  const button = document.querySelector(`#${buttonId}`);
  const status = document.querySelector(`#${statusId}`);

  if (!(button instanceof HTMLButtonElement) || !(status instanceof HTMLElement)) {
    return;
  }

  let configuredUrl;
  try {
    configuredUrl = new URL(url);
  } catch {
    status.textContent = inactiveMessage;
    return;
  }

  if (configuredUrl.protocol !== "https:") {
    status.textContent = inactiveMessage;
    return;
  }

  button.disabled = false;
  status.textContent = readyMessage;
  button.addEventListener("click", () => {
    window.open(configuredUrl.href, "_blank", "noopener,noreferrer");
  });
}

activateExternalButton(
  "linkedin-button",
  "linkedin-status",
  LINKEDIN_PROFILE_URL,
  "Opens Yaw's LinkedIn profile in a new tab.",
  "LinkedIn profile link not configured yet."
);

activateExternalButton(
  "booking-button",
  "booking-status",
  GOOGLE_CALENDAR_BOOKING_URL,
  "Opens the online appointment scheduler in a new tab.",
  "Online scheduling coming soon."
);

const currentYear = document.querySelector("#current-year");
if (currentYear) {
  currentYear.textContent = String(new Date().getFullYear());
}
