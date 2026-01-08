// WRITE YOUR JS CODE HERE

//CONFIGURATION
 let NASA_API_KEY = "gluT8KsYPHP0462CHhSc21iiXtv1GJUHvyZchbvd";
 let SPACEDEVS_API =
  "https://ll.thespacedevs.com/2.2.0/launch/upcoming/?limit=10";
 let SOLAR_SYSTEM_API =
  "https://api.le-systeme-solaire.net/rest/bodies/";

//TODAY IN SPACE (NASA APOD)
function fetchAPOD(date) {
  if (!date) {
    date = new Date().toISOString().split("T")[0];
  }

  // update date immediately
  document.getElementById("apod-date").textContent =
    "Astronomy Picture of the Day - " + date;
  document.getElementById("apod-date-detail").innerHTML =
    "<i class='far fa-calendar mr-2'></i>" + date;
  document.getElementById("apod-date-info").textContent = date;

   let url = "https://api.nasa.gov/planetary/apod?api_key=" + NASA_API_KEY;
  url = url + "&date=" + date;

  fetch(url)
    .then(function (response) {
      if (!response.ok) {
        throw new Error("NASA API Error");
      }
      return response.json();
    })
    .then(function (data) {
       let img = document.getElementById("apod-image");

      if (data.media_type === "image") {
        img.src = data.url;
      } else {
        img.src = "./assets/images/placeholder.webp";
      }

      document.getElementById("apod-title").textContent = data.title;
      document.getElementById("apod-explanation").textContent =
        data.explanation;
      document.getElementById("apod-media-type").textContent =
        data.media_type;
      document.getElementById("apod-copyright").textContent =
        data.copyright ? "© " + data.copyright : "© NASA";
    })
    .catch(function () {
      document.getElementById("apod-title").textContent =
        "NASA APOD service unavailable";
      document.getElementById("apod-explanation").textContent =
        "The image could not be loaded at the moment.";
      document.getElementById("apod-image").src =
        "./assets/images/placeholder.webp";
    });
}

//APOD BUTTONS
document
  .getElementById("today-apod-btn")
  .addEventListener("click", function () {
     let today = new Date().toISOString().split("T")[0];
    document.getElementById("apod-date-input").value = today;
    fetchAPOD(today);
  });

document
  .getElementById("load-date-btn")
  .addEventListener("click", function () {
     let date = document.getElementById("apod-date-input").value;
    if (date === "") {
      alert("Please select a date");
      return;
    }
    fetchAPOD(date);
  });

//LAUNCHES (SPACEDEVS API)
function fetchLaunches() {
  fetch(SPACEDEVS_API)
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
       let grid = document.getElementById("launches-grid");
      grid.innerHTML = "";

      document.getElementById("launches-count").textContent =
        data.results.length + " Launches";
      document.getElementById("launches-count-mobile").textContent =
        data.results.length;

      for ( let i = 0; i < data.results.length; i++) {
         let launch = data.results[i];

         let card = document.createElement("div");
        card.className =
          "bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden";

        // image or fallback
         let imageHtml = "";
        if (launch.image) {
          imageHtml =
            "<img src='" +
            launch.image +
            "' class='w-full h-40 object-cover'>";
        } else {
          imageHtml =
            "<div class='w-full h-40 flex items-center justify-center bg-slate-800'>" +
            "<i class='fas fa-rocket text-5xl text-slate-500'></i>" +
            "</div>";
        }

        card.innerHTML =
          imageHtml +
          "<div class='p-5'>" +
          "<h4 class='font-bold mb-2'>" +
          launch.name +
          "</h4>" +
          "<p class='text-sm text-slate-400'>" +
          launch.launch_service_provider.name +
          "</p>" +
          "<p class='text-sm text-slate-300'>" +
          launch.net.split("T")[0] +
          "</p>" +
          "</div>";

        grid.appendChild(card);
      }
    })
    .catch(function () {
      document.getElementById("launches-grid").textContent =
        "Failed to load launches.";
    });
}

//PLANETS (SOLAR SYSTEM API)
 let planetsData = {};

function fetchPlanets() {
  fetch(SOLAR_SYSTEM_API)
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      for ( let i = 0; i < data.bodies.length; i++) {
         let body = data.bodies[i];
        if (body.isPlanet) {
          planetsData[body.englishName.toLowerCase()] = body;
        }
      }
    });
}

function showPlanet(name) {
   let planet = planetsData[name];
  if (!planet) return;

  document.getElementById("planet-detail-name").textContent =
    planet.englishName;
  document.getElementById("planet-detail-description").textContent =
    planet.englishName + " is a planet in our solar system.";
  document.getElementById("planet-radius").textContent =
    planet.meanRadius + " km";
  document.getElementById("planet-gravity").textContent =
    planet.gravity + " m/s²";
  document.getElementById("planet-moons").textContent =
    planet.moons ? planet.moons.length : 0;
}

//PLANET CARDS EVENTS
 let planetCards = document.getElementsByClassName("planet-card");

for ( let i = 0; i < planetCards.length; i++) {
  planetCards[i].addEventListener("click", function () {
     let planetId = this.getAttribute("data-planet-id");
    showPlanet(planetId);
  });
}

//NAVIGATION
 let navLinks = document.getElementsByClassName("nav-link");
 let sections = document.getElementsByClassName("app-section");

for ( let i = 0; i < navLinks.length; i++) {
  navLinks[i].addEventListener("click", function (e) {
    e.preventDefault();
     let target = this.getAttribute("data-section");

    for ( let j = 0; j < sections.length; j++) {
      if (sections[j].getAttribute("data-section") === target) {
        sections[j].classList.remove("hidden");
      } else {
        sections[j].classList.add("hidden");
      }
    }
  });
}

// INITIAL LOAD
fetchAPOD();
fetchLaunches();
fetchPlanets();
