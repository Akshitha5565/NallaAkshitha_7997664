// ============================================================
//  main.js — Local Community Event Portal
//  Covers all 14 JavaScript Exercises (Beginner Level)
// ============================================================


// ============================================================
// EXERCISE 1: JavaScript Basics & Setup
// - console.log to welcome
// - alert when page loads
// ============================================================

console.log("Welcome to the Community Portal"); // Exercise 1

window.onload = function () {
  alert("Welcome! The Community Event Portal has loaded successfully. 🎉");
  initPortal(); // Start the app after alert
};


// ============================================================
// EXERCISE 2: Syntax, Data Types, and Operators
// - const for fixed values, let for changing values
// - template literals
// - ++ / -- for seat count
// ============================================================

// const for values that won't change
const portalName = "Local Community Event Portal";
const portalCity = "Springfield";

// let for values that can change
let totalSeatsBooked = 0;

// Template literal example
const welcomeMessage = `Welcome to ${portalName} in ${portalCity}!`;
console.log(welcomeMessage); // Exercise 2: template literal

// Seat management using ++ and --
function increaseSeat(event) {
  event.seats++;
  console.log(`Seat added. Available seats: ${event.seats}`);
}

function decreaseSeat(event) {
  event.seats--;
  console.log(`Seat removed. Available seats: ${event.seats}`);
}


// ============================================================
// EXERCISE 5: Objects and Prototypes
// - Event class (constructor)
// - checkAvailability() method
// - Object.entries() example
// ============================================================

// Event class / constructor
class Event {
  constructor(id, name, date, category, location, seats) {
    this.id       = id;
    this.name     = name;
    this.date     = date;
    this.category = category;
    this.location = location;
    this.seats    = seats;
  }
}

// Add checkAvailability to prototype (Exercise 5)
Event.prototype.checkAvailability = function () {
  return this.seats > 0; // true if seats available
};


// ============================================================
// EXERCISE 6: Arrays and Methods
// - push() to add events
// - filter() for music
// - map() for display cards
// ============================================================

// Main events array
let eventsArray = [];

// Add sample events using push() — Exercise 6
eventsArray.push(new Event(1, "Summer Music Fest",     "2025-08-10", "music",    "City Park",     20));
eventsArray.push(new Event(2, "Baking Workshop",       "2025-08-15", "workshop", "Community Hall", 10));
eventsArray.push(new Event(3, "5K Fun Run",            "2025-08-20", "sports",   "Riverside Track", 50));
eventsArray.push(new Event(4, "Jazz Night",            "2025-08-22", "music",    "Town Square",   15));
eventsArray.push(new Event(5, "Cooking Masterclass",   "2025-09-01", "food",     "Kitchen Studio",  8));
eventsArray.push(new Event(6, "Rock Band Battle",      "2025-09-05", "music",    "Open Amphitheater", 0)); // 0 seats — full

// filter(): get only music events — Exercise 6
const musicEvents = eventsArray.filter(function (e) {
  return e.category === "music";
});
console.log("Music events:", musicEvents.map(function (e) { return e.name; }));

// map(): format event display text — Exercise 6
const eventDisplayCards = eventsArray.map(function (e) {
  return `${e.category.charAt(0).toUpperCase() + e.category.slice(1)} — ${e.name}`;
});
console.log("Event display cards:", eventDisplayCards);


// ============================================================
// EXERCISE 4: Functions, Scope, Closures, Higher-Order Functions
// - addEvent(), registerUser(), filterEventsByCategory()
// - closure to count registrations per category
// - callback function example
// ============================================================

// addEvent() — adds a new event to the array
function addEvent(id, name, date, category, location, seats) {
  const newEvent = new Event(id, name, date, category, location, seats);
  eventsArray.push(newEvent);
  console.log(`Event added: ${name}`);
  renderEvents(eventsArray); // refresh displayed cards
  populateEventDropdown();   // refresh form dropdown
}

// registerUser() — registers a user for an event (basic version)
function registerUser(userName, eventId) {
  const foundEvent = eventsArray.find(function (e) { return e.id === eventId; });

  // Exercise 3: try-catch for registration errors
  try {
    if (!foundEvent) {
      throw new Error("Event not found!");
    }
    if (foundEvent.seats <= 0) {
      throw new Error("Sorry, this event is fully booked.");
    }

    // Exercise 3: if-else condition
    if (foundEvent.checkAvailability()) {
      decreaseSeat(foundEvent); // Exercise 2: uses --
      totalSeatsBooked++;       // Exercise 2: uses ++
      categoryCounter(foundEvent.category); // closure call
      console.log(`${userName} successfully registered for: ${foundEvent.name}`);
      renderEvents(getCurrentFilteredEvents()); // re-render cards
      return { success: true, message: `You are registered for "${foundEvent.name}"!` };
    } else {
      return { success: false, message: "No seats available." };
    }

  } catch (error) {
    // Exercise 3: catch block handles errors
    console.error("Registration error:", error.message);
    return { success: false, message: error.message };
  }
}

// filterEventsByCategory() — higher-order function with callback — Exercise 4
function filterEventsByCategory(category, callback) {
  if (category === "all") {
    return callback(eventsArray);
  }
  const filtered = eventsArray.filter(function (e) {
    return e.category === category;
  });
  return callback(filtered);
}

// CLOSURE — tracks total registrations per category — Exercise 4
function makeRegistrationCounter() {
  const counts = {}; // this variable is "closed over" — private
  return function (category) {
    counts[category] = (counts[category] || 0) + 1;
    console.log(`Total registrations in "${category}": ${counts[category]}`);
  };
}
const categoryCounter = makeRegistrationCounter(); // closure instance


// ============================================================
// EXERCISE 7: DOM Manipulation
// - querySelector(), createElement(), appendChild()
// - Dynamically render event cards
// ============================================================

// Get container element
const eventsContainer = document.querySelector("#eventsContainer");

// Render event cards to DOM
function renderEvents(events) {
  // Clear old cards
  eventsContainer.innerHTML = "";

  // Exercise 3: if-else — check if any events exist
  if (events.length === 0) {
    const msg = document.createElement("p");          // Exercise 7
    msg.className = "no-events";
    msg.textContent = "😔 No events found for this filter.";
    eventsContainer.appendChild(msg);                 // Exercise 7
    return;
  }

  // Exercise 3: forEach() loop to display each event
  events.forEach(function (event) {
    // Exercise 3: if-else — hide full events in some loops
    // (Here we show them but mark them as full)

    // Create card element — Exercise 7
    const card = document.createElement("div");       // Exercise 7
    card.className = "event-card";
    card.id = `card-${event.id}`;

    // Seats status text
    const seatsClass  = event.seats > 5 ? "ok" : (event.seats > 0 ? "low" : "ok");
    const seatsText   = event.seats > 0 ? `🪑 ${event.seats} seats left` : "❌ Fully Booked";

    // Card inner HTML
    card.innerHTML = `
      <h3>${event.name}</h3>
      <p>📅 ${event.date}</p>
      <p>📍 ${event.location}</p>
      <span class="category-badge">${event.category}</span>
      <p class="seats-info ${seatsClass}">${seatsText}</p>
    `;

    // Exercise 8: onclick Register button
    const btn = document.createElement("button");     // Exercise 7
    btn.className = "register-btn";
    btn.textContent = event.seats > 0 ? "Register" : "Full";
    btn.disabled = event.seats <= 0;

    // Exercise 8: onclick event handler on each card button
    btn.onclick = function () {
      // Pre-fill the form with this event (convenience)
      document.querySelector("#eventSelect").value = event.id;
      document.querySelector("#register").scrollIntoView({ behavior: "smooth" });
    };

    card.appendChild(btn);                            // Exercise 7
    eventsContainer.appendChild(card);                // Exercise 7
  });
}


// ============================================================
// EXERCISE 8: Event Handling
// - onchange for category filter
// - keydown for search input
// - onclick handled inside renderEvents() above
// ============================================================

// Track current category and search text
let currentCategory = "all";
let currentSearch   = "";

// Helper: get events after applying current filter + search
function getCurrentFilteredEvents() {
  return eventsArray.filter(function (e) {
    const matchesCategory = currentCategory === "all" || e.category === currentCategory;
    const matchesSearch   = e.name.toLowerCase().includes(currentSearch.toLowerCase());
    return matchesCategory && matchesSearch;
  });
}

// Exercise 8: onchange — filter by category dropdown
document.querySelector("#categoryFilter").onchange = function () {
  currentCategory = this.value;
  const filtered = getCurrentFilteredEvents();
  filterEventsByCategory(currentCategory, function (results) {
    // Apply search on top of category filter
    const searchFiltered = results.filter(function (e) {
      return e.name.toLowerCase().includes(currentSearch.toLowerCase());
    });
    renderEvents(searchFiltered);
  });
};

// Exercise 8: keydown — live search as user types
document.querySelector("#searchInput").onkeyup = function () {
  currentSearch = this.value;
  renderEvents(getCurrentFilteredEvents());
};


// ============================================================
// EXERCISE 9: Async JS, Promises, Async/Await
// - Fetch from JSONPlaceholder (mock API)
// - .then() / .catch() version first
// - Then async/await version
// - Loading text shown/hidden
// ============================================================

// Show loading text
function showLoading() {
  document.querySelector("#loadingText").style.display = "block";
}

// Hide loading text
function hideLoading() {
  document.querySelector("#loadingText").style.display = "none";
}

// Version A: using .then() and .catch() — Exercise 9
function fetchEventDataWithPromise() {
  showLoading();
  fetch("https://jsonplaceholder.typicode.com/todos?_limit=3") // mock API
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      hideLoading();
      console.log("Fetched data using .then():", data);
      // We use our own events array for display; this just demonstrates the pattern
    })
    .catch(function (error) {
      hideLoading();
      console.error("Fetch error (.then/.catch):", error);
    });
}

// Version B: using async/await — Exercise 9
async function fetchEventDataAsync() {
  showLoading();
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/todos?_limit=3");
    const data     = await response.json();
    hideLoading();
    console.log("Fetched data using async/await:", data);
  } catch (error) {
    hideLoading();
    console.error("Fetch error (async/await):", error);
  }
}


// ============================================================
// EXERCISE 10: Modern JavaScript Features
// - let & const (used throughout)
// - Default parameters
// - Destructuring
// - Spread operator
// ============================================================

// Default parameter — Exercise 10
function greetUser(name = "Guest", city = "your city") {
  return `Hello, ${name}! Welcome to events in ${city}.`;
}
console.log(greetUser());                      // uses defaults
console.log(greetUser("Priya", "Hyderabad")); // uses provided values

// Destructuring an event object — Exercise 10
const firstEvent = eventsArray[0];
const { name: eventName, date: eventDate, category: eventCategory } = firstEvent;
console.log(`Destructuring example → Name: ${eventName}, Date: ${eventDate}, Category: ${eventCategory}`);

// Spread operator — clone events array before filtering — Exercise 10
const clonedEvents = [...eventsArray]; // spread: creates a copy
const sportsOnly   = clonedEvents.filter(function (e) { return e.category === "sports"; });
console.log("Sports events (spread + filter):", sportsOnly.map(function (e) { return e.name; }));


// ============================================================
// EXERCISE 11: Working with Forms
// - Capture name, email, event using form.elements
// - preventDefault()
// - Validate empty fields, show inline errors
// ============================================================

// Populate event dropdown in registration form
function populateEventDropdown() {
  const select = document.querySelector("#eventSelect");
  // Keep the first default option, remove the rest
  select.innerHTML = '<option value="">-- Choose an Event --</option>';
  eventsArray.forEach(function (e) {
    const option = document.createElement("option");
    option.value       = e.id;
    option.textContent = `${e.name} (${e.seats} seats)`;
    if (e.seats === 0) {
      option.disabled    = true;
      option.textContent += " — Full";
    }
    select.appendChild(option);
  });
}

// Form submit handler — Exercise 11
document.querySelector("#registrationForm").addEventListener("submit", function (e) {
  e.preventDefault(); // Exercise 11: prevent page reload

  // Capture form values — Exercise 11
  const userName  = document.querySelector("#userName").value.trim();
  const userEmail = document.querySelector("#userEmail").value.trim();
  const eventId   = parseInt(document.querySelector("#eventSelect").value);

  // Clear previous error messages
  document.querySelector("#nameError").textContent  = "";
  document.querySelector("#emailError").textContent = "";
  document.querySelector("#eventError").textContent = "";
  const msgEl = document.querySelector("#formMessage");
  msgEl.textContent = "";
  msgEl.className   = "";

  // Validation — Exercise 11
  let isValid = true;

  if (!userName) {
    document.querySelector("#nameError").textContent = "⚠️ Please enter your name.";
    isValid = false;
  }

  if (!userEmail || !userEmail.includes("@")) {
    document.querySelector("#emailError").textContent = "⚠️ Please enter a valid email.";
    isValid = false;
  }

  if (!eventId) {
    document.querySelector("#eventError").textContent = "⚠️ Please select an event.";
    isValid = false;
  }

  if (!isValid) return; // stop if validation fails

  // Exercise 12: AJAX / Fetch POST with setTimeout delay
  submitRegistration(userName, userEmail, eventId);
});


// ============================================================
// EXERCISE 12: AJAX & Fetch API
// - POST with fetch()
// - Show success/failure message
// - setTimeout for simulated delay
// ============================================================

function submitRegistration(userName, userEmail, eventId) {
  const msgEl = document.querySelector("#formMessage");
  msgEl.textContent = "⏳ Submitting your registration...";
  msgEl.className   = "";

  console.log("Form submission started — name:", userName, "email:", userEmail, "eventId:", eventId);

  // Simulate a delayed response using setTimeout — Exercise 12
  setTimeout(function () {

    // Exercise 12: POST request using fetch()
    fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userName, userEmail, eventId })
    })
      .then(function (response) {
        if (!response.ok) throw new Error("Server error");
        return response.json();
      })
      .then(function (data) {
        console.log("POST success — server response:", data); // Exercise 13: debug log

        // Register user locally (seats --)
        const result = registerUser(userName, eventId);

        if (result.success) {
          msgEl.textContent = `✅ ${result.message}`;
          msgEl.className   = "success";
          document.querySelector("#registrationForm").reset(); // clear form
          populateEventDropdown(); // update dropdown seats
        } else {
          msgEl.textContent = `❌ ${result.message}`;
          msgEl.className   = "error";
        }
      })
      .catch(function (error) {
        console.error("POST failed:", error); // Exercise 13: debug log
        msgEl.textContent = "❌ Submission failed. Please try again.";
        msgEl.className   = "error";
      });

  }, 1500); // 1.5 second fake delay — Exercise 12
}


// ============================================================
// EXERCISE 5: Object.entries() — populate the table
// ============================================================

function populateEventTable() {
  const tableBody = document.querySelector("#tableBody");
  tableBody.innerHTML = "";

  // Use Object.entries() on the first event — Exercise 5
  const entries = Object.entries(eventsArray[0]);
  entries.forEach(function ([key, value]) {
    const row = document.createElement("tr");
    row.innerHTML = `<td><strong>${key}</strong></td><td>${value}</td>`;
    tableBody.appendChild(row);
  });
}


// ============================================================
// EXERCISE 13: Debugging & Testing
// - console.log checkpoints
// - Comments explain where to add breakpoints
// ============================================================

// Add a breakpoint on the line below in Chrome DevTools (Sources tab)
function debugRegistration(userName, eventId) {
  console.log("--- DEBUG: Registration Start ---");
  console.log("User Name:", userName);     // Inspect this in DevTools
  console.log("Event ID:", eventId);       // Inspect this in DevTools
  const event = eventsArray.find(function (e) { return e.id === eventId; });
  console.log("Found Event:", event);      // Inspect this in DevTools
  console.log("--- DEBUG: Registration End ---");
}


// ============================================================
// EXERCISE 14: jQuery and JS Frameworks
// - jQuery click handler
// - fadeIn() and fadeOut()
// - Note about React/Vue advantage (in HTML)
// ============================================================

// jQuery: toggle message with fadeIn / fadeOut
// This uses the jQuery loaded via CDN in index.html
$(document).ready(function () {
  let isVisible = false;

  // Exercise 14: jQuery click handler
  $("#jqueryBtn").click(function () {
    if (!isVisible) {
      $("#jqueryMessage").fadeIn(600); // Exercise 14: fadeIn
      isVisible = true;
    } else {
      $("#jqueryMessage").fadeOut(600); // Exercise 14: fadeOut
      isVisible = false;
    }
  });
});


// ============================================================
// INIT: Start the portal
// ============================================================

function initPortal() {
  console.log("=== Portal Initializing ===");

  // Render all events on page load
  renderEvents(eventsArray);

  // Populate registration form dropdown
  populateEventDropdown();

  // Fill the Object.entries() table
  populateEventTable();

  // Run Promise-based fetch (Exercise 9 — .then version)
  fetchEventDataWithPromise();

  // Run async/await fetch (Exercise 9 — await version)
  fetchEventDataAsync();

  // Log a destructuring + spread demo
  const { name, seats } = eventsArray[1]; // destructuring — Exercise 10
  console.log(`Destructured event: "${name}", Seats: ${seats}`);

  const copy = [...eventsArray]; // spread copy — Exercise 10
  console.log(`Spread copy has ${copy.length} events.`);

  console.log("=== Portal Ready ===");
}

// ============================================================
// END OF main.js
// ============================================================
