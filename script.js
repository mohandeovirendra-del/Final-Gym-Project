var form = document.getElementById("registrationForm");

if (form) {
    form.addEventListener("submit", function(event) {
        event.preventDefault();
        validateForm();
    });
}

function validateForm() {
    var fullName = document.getElementById("fullName").value;
    var email = document.getElementById("email").value;
    var phone = document.getElementById("phone").value;
    var membership = document.getElementById("membership").value;
    var goals = document.getElementById("goals").value;
    var age = document.getElementById("age").value;
    var startDate = document.getElementById("startDate").value;
    var trainingTime = document.getElementById("trainingTime").value;

    var errors = [];

    if (fullName === "") {
        errors.push("Full name is required.");
    }

    if (email === "") {
        errors.push("Email address is required.");
    } else if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
        errors.push("Email must be in a valid format.");
    }

    if (phone === "") {
        errors.push("Phone number is required.");
    } else if (phone.length < 10) {
        errors.push("Phone number must have at least 10 numbers.");
    }

    if (membership === "") {
        errors.push("Membership type is required.");
    }

    if (goals === "") {
        errors.push("Fitness goals are required.");
    }

    if (age === "") {
        errors.push("Age is required.");
    } else if (isNaN(age) || age < 12 || age > 100) {
        errors.push("Age must be a number between 12 and 100.");
    }

    if (startDate === "") {
        errors.push("Preferred start date is required.");
    }

    if (trainingTime === "") {
        errors.push("Preferred training time is required.");
    }

    var message = document.getElementById("formMessage");

    if (errors.length > 0) {
        var output = "<ul>";

        for (var i = 0; i < errors.length; i++) {
            output += "<li>" + errors[i] + "</li>";
        }

        output += "</ul>";
        message.innerHTML = output;
        message.style.color = "red";
    } else {
        message.innerHTML = "Registration submitted successfully!";
        message.style.color = "green";
        form.reset();
    }
}

var workoutButton = document.getElementById("workoutButton");

if (workoutButton) {
    workoutButton.addEventListener("click", generateWorkout);
}

function generateWorkout() {
    var workouts = [
        "20 push-ups, 20 squats, and 10 minutes of jogging",
        "15 sit-ups, 15 lunges, and 5 minutes of jump rope",
        "30 jumping jacks, 20 crunches, and 10 push-ups",
        "10 burpees, 20 squats, and 15 mountain climbers"
    ];

    var randomNumber = Math.floor(Math.random() * workouts.length);
    document.getElementById("workoutDisplay").innerHTML = workouts[randomNumber];
}

var progressButton = document.getElementById("progressButton");
var progress = 0;

if (progressButton) {
    progressButton.addEventListener("click", updateProgress);
}

function updateProgress() {
    if (progress < 100) {
        progress = progress + 10;
    } else {
        progress = 100;
    }

    document.getElementById("progressBar").style.width = progress + "%";
    document.getElementById("progressBar").innerHTML = progress + "%";
}

var dayButtons = document.getElementsByClassName("dayButton");

var gymEvents = [
    "Leg Day Mondays - 5:00 PM",
    "Cardio Tuesday - 4:30 PM",
    "Core Workout Wednesday - 5:30 PM",
    "Upper Body Thursday - 6:00 PM",
    "Lifting Fridays - 5:00 PM",
    "Stretch and Recovery Saturday - 10:00 AM"
];

for (var i = 0; i < dayButtons.length; i++) {
    dayButtons[i].addEventListener("click", showGymEvent);
}

function showGymEvent() {
    var day = this.getAttribute("data-day");
    var eventDisplay = document.getElementById("eventDisplay");

    if (day === "Monday") {
        eventDisplay.innerHTML = gymEvents[0];
    } else if (day === "Tuesday") {
        eventDisplay.innerHTML = gymEvents[1];
    } else if (day === "Wednesday") {
        eventDisplay.innerHTML = gymEvents[2];
    } else if (day === "Thursday") {
        eventDisplay.innerHTML = gymEvents[3];
    } else if (day === "Friday") {
        eventDisplay.innerHTML = gymEvents[4];
    } else if (day === "Saturday") {
        eventDisplay.innerHTML = gymEvents[5];
    } else {
        eventDisplay.innerHTML = "No class scheduled.";
    }
}