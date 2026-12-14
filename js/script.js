// COURSE BUTTON FUNCTION

function showCourse(courseName) {

    alert(
        "Welcome to LakshyaGov Academy!\n\n" +
        "You selected: " + courseName +
        "\n\nYour preparation journey starts here!"
    );

}


// MOCK TEST BUTTON

function startTest() {

    alert(
        "Welcome to LakshyaGov Academy Mock Tests!\n\n" +
        "Practice questions will be available soon."
    );

}


// CONTACT FORM FUNCTION

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const studentName =
        document.getElementById("name").value;

    const selectedExam =
        document.getElementById("exam").value;

    const message =
        document.getElementById("formMessage");

    message.textContent =
        "Thank you, " + studentName +
        "! Your enquiry for " + selectedExam +
        " has been received successfully.";

    contactForm.reset();

});


// WELCOME MESSAGE IN CONSOLE

console.log(
    "Welcome to LakshyaGov Academy!"
);