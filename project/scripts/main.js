const bulawayoCourts = [
  {
    name: "Khanyisile",
    location: "Mzilikazi",
    access: "Public",
    hoopStatus: "Good nets",
    peakTimes: "Weekdays 16:00",
    image: "images/courts/court-amplus.webp",
    imageSmall: "images/courts/court-amplus-480.webp",
    imageSmallWidth: 360,
    imageWidth: 720,
    imageHeight: 960,
    imageAlt: "Outdoor basketball court at sunset at Amplus Academy, Las Vegas; illustrative photo",
    imageCredit: "Alyssiui, CC0",
    imageSource: "https://commons.wikimedia.org/wiki/File:Amplus_Basketball_Court_-_October_2023.jpg",
    license: "CC0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/"
  },
  {
    name: "Luveve Community Court",
    location: "Luveve",
    access: "Private",
    hoopStatus: "Good nets",
    peakTimes: "Weekdays 16:30",
    image: "images/courts/court-krc.webp",
    imageSmall: "images/courts/court-krc-480.webp",
    imageSmallWidth: 480,
    imageWidth: 960,
    imageHeight: 443,
    imageAlt: "Basketball court at K Ramakrishnan College of Engineering, India; illustrative photo",
    imageCredit: "SamuelDutta, CC BY 4.0 (cropped and resized)",
    imageSource: "https://commons.wikimedia.org/wiki/File:Basketball_Court_at_K_Ramakrishnan_College_of_Engineering.jpg",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/"
  },
  {
    name: "Nkulumane Court",
    location: "Nkulumane",
    access: "Public",
    hoopStatus: "Net condition unverified",
    peakTimes: "Weekends 10:00",
    image: "images/courts/court-marsiling.webp",
    imageSmall: "images/courts/court-marsiling-480.webp",
    imageSmallWidth: 480,
    imageWidth: 960,
    imageHeight: 720,
    imageAlt: "Covered public basketball court at Marsiling Rise, Singapore; illustrative photo",
    imageCredit: "Wzhkevin, CC BY-SA 4.0 (cropped and resized)",
    imageSource: "https://commons.wikimedia.org/wiki/File:Covered_public_basketball_court_at_Marsiling_Rise,_Singapore.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  {
    name: "Tshabalala Court",
    location: "Tshabalala",
    access: "Public",
    hoopStatus: "Good nets",
    peakTimes: "Weekdays 17:00",
    image: "images/courts/court-amplus.webp",
    imageSmall: "images/courts/court-amplus-480.webp",
    imageSmallWidth: 360,
    imageWidth: 720,
    imageHeight: 960,
    imageAlt: "Outdoor basketball court at sunset at Amplus Academy, Las Vegas; illustrative photo",
    imageCredit: "Alyssiui, CC0",
    imageSource: "https://commons.wikimedia.org/wiki/File:Amplus_Basketball_Court_-_October_2023.jpg",
    license: "CC0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/"
  },
  {
    name: "Mpopoma Court",
    location: "Mpopoma",
    access: "Public",
    hoopStatus: "Net condition unverified",
    peakTimes: "Weekends 15:00",
    image: "images/courts/court-krc.webp",
    imageSmall: "images/courts/court-krc-480.webp",
    imageSmallWidth: 480,
    imageWidth: 960,
    imageHeight: 443,
    imageAlt: "Basketball court at K Ramakrishnan College of Engineering, India; illustrative photo",
    imageCredit: "SamuelDutta, CC BY 4.0 (cropped and resized)",
    imageSource: "https://commons.wikimedia.org/wiki/File:Basketball_Court_at_K_Ramakrishnan_College_of_Engineering.jpg",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/"
  },
  {
    name: "Emganwini Court",
    location: "Emganwini",
    access: "Private",
    hoopStatus: "Good nets",
    peakTimes: "Weekdays 16:00",
    image: "images/courts/court-marsiling.webp",
    imageSmall: "images/courts/court-marsiling-480.webp",
    imageSmallWidth: 480,
    imageWidth: 960,
    imageHeight: 720,
    imageAlt: "Covered public basketball court at Marsiling Rise, Singapore; illustrative photo",
    imageCredit: "Wzhkevin, CC BY-SA 4.0 (cropped and resized)",
    imageSource: "https://commons.wikimedia.org/wiki/File:Covered_public_basketball_court_at_Marsiling_Rise,_Singapore.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  {
    name: "Pelandaba Court",
    location: "Pelandaba",
    access: "Public",
    hoopStatus: "Net condition unverified",
    peakTimes: "Weekends 09:00",
    image: "images/courts/court-amplus.webp",
    imageSmall: "images/courts/court-amplus-480.webp",
    imageSmallWidth: 360,
    imageWidth: 720,
    imageHeight: 960,
    imageAlt: "Outdoor basketball court at sunset at Amplus Academy, Las Vegas; illustrative photo",
    imageCredit: "Alyssiui, CC0",
    imageSource: "https://commons.wikimedia.org/wiki/File:Amplus_Basketball_Court_-_October_2023.jpg",
    license: "CC0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/"
  },
  {
    name: "Hillside Court",
    location: "Hillside",
    access: "Public",
    hoopStatus: "Good nets",
    peakTimes: "Weekdays 17:30",
    image: "images/courts/court-krc.webp",
    imageSmall: "images/courts/court-krc-480.webp",
    imageSmallWidth: 480,
    imageWidth: 960,
    imageHeight: 443,
    imageAlt: "Basketball court at K Ramakrishnan College of Engineering, India; illustrative photo",
    imageCredit: "SamuelDutta, CC BY 4.0 (cropped and resized)",
    imageSource: "https://commons.wikimedia.org/wiki/File:Basketball_Court_at_K_Ramakrishnan_College_of_Engineering.jpg",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/"
  }
];

function renderCourts(courtsArray) {
  const courtContainer = document.querySelector("#court-list");

  if (!courtContainer) {
    return;
  }

  courtContainer.innerHTML = courtsArray.map((court) => `
    <article class="court-card">
      <figure>
        <img src="${court.image}" srcset="${court.imageSmall} ${court.imageSmallWidth}w, ${court.image} ${court.imageWidth}w" sizes="(min-width: 75rem) 21.5rem, (min-width: 48rem) calc((100vw - 8rem) / 3), calc(100vw - 5rem)" alt="${court.imageAlt}" width="${court.imageWidth}" height="${court.imageHeight}" loading="lazy">
        <figcaption>
          Photo: <a href="${court.imageSource}">${court.imageCredit}</a>
          (<a href="${court.licenseUrl}">${court.license}</a>)
        </figcaption>
      </figure>
      <div class="court-card-content">
        <h3>${court.name}</h3>
        <p><strong>Location:</strong> ${court.location}</p>
        <p><strong>Access:</strong> ${court.access}</p>
        <p><strong>Hoop status:</strong> ${court.hoopStatus}</p>
        <p><strong>Peak times:</strong> ${court.peakTimes}</p>
      </div>
    </article>
  `).join("");
}

function filterCourts(criteria) {
  const normalizedCriteria = criteria.toLowerCase();
  let filteredCourts;

  if (normalizedCriteria === "all") {
    filteredCourts = bulawayoCourts.filter(() => true);
  } else {
    filteredCourts = bulawayoCourts.filter(
      (court) => court.access.toLowerCase() === normalizedCriteria
    );
  }

  renderCourts(filteredCourts);

  const filterStatus = document.querySelector("#filter-status");
  if (filterStatus) {
    const countLabel = filteredCourts.length === 1 ? "court" : "courts";
    const accessLabel = normalizedCriteria === "all"
      ? ""
      : ` ${normalizedCriteria}`;
    filterStatus.textContent = `Showing ${filteredCourts.length}${accessLabel} ${countLabel}.`;
  }
}

const filterButtons = document.querySelectorAll("[data-filter]");
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterCourts(button.dataset.filter);
    filterButtons.forEach((filterButton) => {
      filterButton.setAttribute(
        "aria-pressed",
        String(filterButton === button)
      );
    });
  });
});

if (filterButtons.length > 0) {
  filterCourts("All");
} else {
  renderCourts(bulawayoCourts);
}

const runsStorageKey = "bulawayoHoopsRuns";

function getSavedRuns() {
  const storedRuns = localStorage.getItem(runsStorageKey);
  if (storedRuns === null) {
    return [];
  }

  const savedRuns = JSON.parse(storedRuns);
  if (!Array.isArray(savedRuns)) {
    throw new TypeError("Saved check-ins must be an array.");
  }

  return savedRuns;
}

function escapeHtml(value) {
  const characterEntities = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  };

  return String(value).replace(
    /[&<>"']/g,
    (character) => characterEntities[character]
  );
}

function renderRunsList() {
  const runsList = document.querySelector("#runs-list");
  if (!runsList) {
    return;
  }

  const savedRuns = getSavedRuns();
  if (savedRuns.length === 0) {
    runsList.innerHTML = `<li>No check-ins saved yet.</li>`;
    return;
  }

  runsList.innerHTML = savedRuns.map((run) => `
    <li>
      <strong>${escapeHtml(run.playerName)}</strong> at ${escapeHtml(run.court)}
      <time datetime="${escapeHtml(run.time)}">${escapeHtml(new Date(run.time).toLocaleString())}</time>
    </li>
  `).join("");
}

function handleCheckIn(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const formData = new FormData(form);
  const newRun = {
    playerName: String(formData.get("playerName")).trim(),
    court: String(formData.get("court")),
    time: String(formData.get("time"))
  };
  if (!newRun.playerName) {
    document.querySelector("#check-in-status").textContent = "Enter a player name before checking in.";
    return;
  }

  const savedRuns = [...getSavedRuns(), newRun];

  localStorage.setItem(runsStorageKey, JSON.stringify(savedRuns));
  form.reset();
  document.querySelector("#check-in-status").textContent = "Your check-in was saved in this browser.";
  renderRunsList();
}

const checkInForm = document.querySelector("#checkin-form");
if (checkInForm) {
  checkInForm.addEventListener("submit", handleCheckIn);
  renderRunsList();
}
