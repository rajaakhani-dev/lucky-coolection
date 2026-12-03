
// ==================================================
// CONTACT FORM
// ==================================================

const contactForm =
    document.querySelector("#contactForm");

const contactName =
    document.querySelector("#contactName");

const contactEmail =
    document.querySelector("#contactEmail");

const contactSubject =
    document.querySelector("#contactSubject");

const contactMessage =
    document.querySelector("#contactMessage");

const contactError =
    document.querySelector("#contactError");

const contactSuccess =
    document.querySelector("#contactSuccess");


// ==================================================
// FORM SUBMIT
// ==================================================

contactForm.addEventListener("submit", (event) => {

    event.preventDefault();


    // Clear messages

    contactError.textContent = "";

    contactSuccess.textContent = "";


    // Get values

    const name =
        contactName.value.trim();

    const email =
        contactEmail.value.trim();

    const subject =
        contactSubject.value.trim();

    const message =
        contactMessage.value.trim();


    // ==================================================
    // VALIDATION
    // ==================================================

    if (name === "") {

        contactError.textContent =
            "Please enter your name.";

        return;
    }


    if (email === "") {

        contactError.textContent =
            "Please enter your email.";

        return;
    }


    if (subject === "") {

        contactError.textContent =
            "Please enter a subject.";

        return;
    }


    if (message === "") {

        contactError.textContent =
            "Please enter your message.";

        return;
    }


    // ==================================================
    // SUCCESS
    // ==================================================

    contactSuccess.textContent =
        "Your message has been submitted successfully!";


    console.log({
        name,
        email,
        subject,
        message
    });


    // Clear form

    contactForm.reset();

});
