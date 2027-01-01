const filterButtons = document.querySelectorAll(".filter-btn");
const menuCards = document.querySelectorAll(".menu-card");

filterButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        const selectedCategory = button.dataset.filter;

        filterButtons.forEach(function(filterButton) {
            filterButton.classList.remove("active");
            filterButton.setAttribute("aria-pressed", "false");
        });

        button.classList.add("active");
        button.setAttribute("aria-pressed", "true");

        menuCards.forEach(function(card) {
            if (
                selectedCategory === "all" ||
                card.dataset.category === selectedCategory
            ) {
                card.hidden = false;
            } else {
                card.hidden = true;
            }
        });
    });
});


// TABLE BOOKING FORM VALIDATION

const bookingForm = document.querySelector("#booking-form");

if (bookingForm) {
    const nameInput = document.querySelector("#booking-name");
    const phoneInput = document.querySelector("#booking-phone");
    const dateInput = document.querySelector("#booking-date");
    const guestsInput = document.querySelector("#booking-guests");
    const noteInput = document.querySelector("#booking-note");
    const successBox = document.querySelector("#booking-success");
    const bookingSummary = document.querySelector("#booking-summary");

    // Prevent visitors from selecting a date in the past.
    const today = new Date();
    const localToday = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    dateInput.min = localToday;

    // Display an error message beside the field.
    function showError(input, message) {
        const errorMessage = document.querySelector(
            `#${input.id.replace("booking-", "")}-error`
        );

        errorMessage.textContent = message;
        input.setAttribute("aria-invalid", "true");
    }

    // Clear the error when the visitor edits the field.
    function clearError(input) {
        const errorMessage = document.querySelector(
            `#${input.id.replace("booking-", "")}-error`
        );

        errorMessage.textContent = "";
        input.removeAttribute("aria-invalid");
    }

    // Clear errors when a field is changed.
    [nameInput, phoneInput, dateInput, guestsInput].forEach(function(input) {
        input.addEventListener("input", function() {
            clearError(input);
        });

        input.addEventListener("change", function() {
            clearError(input);
        });
    });

    // Validate the booking form when submitted.
    bookingForm.addEventListener("submit", function(event) {
        event.preventDefault();

        successBox.hidden = true;

        let isValid = true;

        const name = nameInput.value.trim();
        const phone = phoneInput.value.trim();
        const bookingDate = dateInput.value;
        const guests = Number(guestsInput.value);

        // Clear previous error messages.
        [nameInput, phoneInput, dateInput, guestsInput].forEach(clearError);

        // NAME VALIDATION
        if (name === "") {
            showError(nameInput, "Please enter your name.");
            isValid = false;
        }

        // PHONE NUMBER VALIDATION
        const phoneDigits = phone.replace(/\D/g, "");
        const phonePattern = /^[+]?([0-9\s().-]+)$/;

        if (
            phone === "" ||
            !phonePattern.test(phone) ||
            phoneDigits.length < 7 ||
            phoneDigits.length > 15
        ) {
            showError(
                phoneInput,
                "Please enter a valid phone number with 7 to 15 digits."
            );

            isValid = false;
        }

        // BOOKING DATE VALIDATION
        if (bookingDate === "") {
            showError(dateInput, "Please choose a booking date.");
            isValid = false;
        } else if (bookingDate < localToday) {
            showError(dateInput, "Please choose today or a future date.");
            isValid = false;
        }

        // NUMBER OF GUESTS VALIDATION
        if (
            guestsInput.value.trim() === "" ||
            !Number.isInteger(guests) ||
            guests < 1 ||
            guests > 12
        ) {
            showError(
                guestsInput,
                "Please choose between 1 and 12 guests."
            );

            isValid = false;
        }

        // Stop submission if any field is invalid.
        if (!isValid) {
            const firstInvalidField = bookingForm.querySelector(
                '[aria-invalid="true"]'
            );

            if (firstInvalidField) {
                firstInvalidField.focus();
            }

            return;
        }

        // Format the booking date.
        const readableDate = new Date(
            bookingDate + "T00:00:00"
        ).toLocaleDateString("en-PK", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });

        // Read the optional note.
        const note = noteInput.value.trim();

        // Create a booking confirmation summary.
        bookingSummary.textContent =
            `Thank you, ${name}. Your table request is for ${guests} guest(s) on ${readableDate}. We can use ${phone} to contact you.${note ? " Your note: " + note : ""}`;

        // Show the success message.
        successBox.hidden = false;

        successBox.scrollIntoView({
            behavior: "smooth",
            block: "nearest"
        });
    });
}