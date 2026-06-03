// =============================================
// Exercise 6: Event Handling
// =============================================

// onblur - validate phone number
function validatePhone(value) {
  var phone = value.trim();
  if (phone.length !== 10 || isNaN(phone)) {
    alert("Please enter a valid 10-digit phone number.");
  }
}

// onchange - show event fee
function showFee(value) {
  var fees = {
    music: "Entry Fee: FREE",
    food: "Entry Fee: ₹50",
    sports: "Entry Fee: ₹20",
    art: "Entry Fee: ₹30"
  };
  var display = document.getElementById("feeDisplay");
  display.innerText = fees[value] || "";
}

// onclick - submit form confirmation
function submitForm() {
  var name = document.getElementById("name").value;
  var email = document.getElementById("email").value;
  var eventType = document.getElementById("eventType").value;

  if (!name || !email || !eventType) {
    alert("Please fill in all required fields.");
    return;
  }

  // Exercise 5: output element
  var output = document.getElementById("formOutput");
  output.value = "Thank you, " + name + "! You have registered for the " + eventType + " event.";
}

// onkeyup - count characters in message textarea
function countChars(value) {
  document.getElementById("charCount").innerText = "Characters: " + value.length;
}

// onkeyup - count characters in feedback textarea
function countFeedback(value) {
  document.getElementById("feedbackCount").innerText = "Characters: " + value.length;
}

// ondblclick - enlarge image
function enlargeImage(img) {
  if (img.style.width === "360px") {
    img.style.width = "180px";
    img.style.height = "120px";
  } else {
    img.style.width = "360px";
    img.style.height = "240px";
  }
}

// =============================================
// Exercise 7: Video Media Events
// =============================================

function videoReady() {
  document.getElementById("videoStatus").innerText = "Video ready to play!";
}

// onbeforeunload - warn user if leaving page with unfinished form
window.onbeforeunload = function () {
  var name = document.getElementById("name").value;
  if (name.length > 0) {
    return "You have unfinished registration. Are you sure you want to leave?";
  }
};

// =============================================
// Exercise 8: localStorage & sessionStorage
// =============================================

// Load saved preference on page load
window.onload = function () {
  var saved = localStorage.getItem("preferredEvent");
  if (saved) {
    var select = document.getElementById("prefEvent");
    select.value = saved;
    document.getElementById("prefStatus").innerText = "Loaded saved preference: " + saved;
  }
};

// Save preference to localStorage
function savePreference(value) {
  if (value) {
    localStorage.setItem("preferredEvent", value);
    sessionStorage.setItem("currentSession", value);
    document.getElementById("prefStatus").innerText = "Preference saved: " + value;
  }
}

// Clear localStorage and sessionStorage
function clearPreferences() {
  localStorage.clear();
  sessionStorage.clear();
  document.getElementById("prefEvent").value = "";
  document.getElementById("prefStatus").innerText = "Preferences cleared.";
}

// =============================================
// Exercise 9: Geolocation
// =============================================

function findNearbyEvents() {
  var result = document.getElementById("locationResult");
  result.innerText = "Locating you...";

  if (!navigator.geolocation) {
    result.innerText = "Geolocation is not supported by your browser.";
    return;
  }

  var options = {
    enableHighAccuracy: true,
    timeout: 8000,
    maximumAge: 0
  };

  navigator.geolocation.getCurrentPosition(
    function (position) {
      var lat = position.coords.latitude.toFixed(4);
      var lon = position.coords.longitude.toFixed(4);
      result.innerText = "Your location: Latitude " + lat + ", Longitude " + lon +
        ". Showing events near you!";
    },
    function (error) {
      if (error.code === error.PERMISSION_DENIED) {
        result.innerText = "Location access denied. Please allow location permission.";
      } else if (error.code === error.TIMEOUT) {
        result.innerText = "Location request timed out. Please try again.";
      } else {
        result.innerText = "Unable to retrieve location.";
      }
    },
    options
  );
}

// =============================================
// Exercise 10: Console logs for DevTools
// =============================================

console.log("Portal loaded successfully.");
console.log("Use Chrome DevTools (F12) to inspect elements and debug.");

// Example: log form submission for debugging
document.getElementById("registrationForm").addEventListener("submit", function (e) {
  e.preventDefault();
  console.log("Form submitted:", {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    eventType: document.getElementById("eventType").value
  });
});
