"use strict";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const registrationCriteria = [
    { label: "8 characters", test: (value) => value.length >= 8 },
    { label: "uppercase letter", test: (value) => /[A-Z]/.test(value) },
    { label: "lowercase letter", test: (value) => /[a-z]/.test(value) },
    { label: "number", test: (value) => /\d/.test(value) },
    { label: "symbol", test: (value) => /[^A-Za-z0-9\s]/.test(value) }
];

function getPasswordStrength(value) {
    return registrationCriteria.filter((criterion) => criterion.test(value)).length;
}

function showPasswordStrength(form, value) {
    const fill = form.querySelector("[data-strength-fill]");
    const label = form.querySelector("[data-strength-label]");
    const progress = form.querySelector('[role="progressbar"]');

    if (!fill || !label || !progress) {
        return;
    }

    const strength = value ? getPasswordStrength(value) : 0;
    const labels = ["Not entered", "Weak", "Weak", "Fair", "Good", "Strong"];
    const colors = ["transparent", "#ff8e9b", "#ff8e9b", "#ffbd69", "#f0d264", "#65dca0"];

    fill.style.width = `${strength * 20}%`;
    fill.style.backgroundColor = colors[strength];
    label.textContent = labels[strength];
    progress.setAttribute("aria-valuenow", String(strength));
}

function setFieldError(form, input, message) {
    const error = form.querySelector(`[data-error-for="${input.name}"]`);

    input.setAttribute("aria-invalid", message ? "true" : "false");
    if (error) {
        error.textContent = message;
        error.hidden = !message;
    }
}

function validateForm(form) {
    const formType = form.dataset.form;
    const values = new FormData(form);
    let firstInvalidInput = null;
    let isValid = true;

    form.querySelectorAll("[name]").forEach((input) => {
        if (input.type === "checkbox") {
            const message = input.required && !input.checked ? "Please accept this to continue." : "";
            setFieldError(form, input, message);
            if (message) {
                isValid = false;
                firstInvalidInput = firstInvalidInput || input;
            }
            return;
        }

        const value = input.type === "password" ? input.value : input.value.trim();
        let message = "";

        if (input.required && !value) {
            message = "This field is required.";
        } else if (input.name === "email" && value && !emailPattern.test(value)) {
            message = "Enter a valid email address.";
        } else if (input.name === "name" && value && value.length < 2) {
            message = "Enter your full name.";
        } else if (input.name === "phone" && value) {
            const digits = value.replace(/\D/g, "");
            if (!/^[+]?[0-9().\-\s]+$/.test(value) || digits.length < 10 || digits.length > 15) {
                message = "Enter a valid phone number with 10 to 15 digits.";
            }
        } else if (input.name === "password" && value && formType === "register") {
            if (getPasswordStrength(value) < 5) {
                message = "Use at least 8 characters with uppercase, lowercase, a number, and a symbol.";
            }
        } else if (input.name === "confirmPassword" && value && value !== values.get("password")) {
            message = "Passwords do not match.";
        }

        setFieldError(form, input, message);
        if (message) {
            isValid = false;
            firstInvalidInput = firstInvalidInput || input;
        }
    });

    if (firstInvalidInput) {
        firstInvalidInput.focus();
    }

    return isValid;
}

document.querySelectorAll(".auth-form").forEach((form) => {
    const status = form.querySelector("[data-form-status]");
    const password = form.querySelector('[name="password"]');

    form.querySelectorAll("[data-toggle-password]").forEach((button) => {
        button.addEventListener("click", () => {
            const target = document.getElementById(button.dataset.togglePassword);
            const isVisible = target.type === "text";
            target.type = isVisible ? "password" : "text";
            button.textContent = isVisible ? "Show" : "Hide";
            button.setAttribute("aria-pressed", String(!isVisible));
        });
    });

    if (password && form.dataset.form === "register") {
        password.addEventListener("input", () => showPasswordStrength(form, password.value));
    }

    form.addEventListener("input", (event) => {
        const input = event.target;
        if (input.name) {
            setFieldError(form, input, "");
        }
        if (input.name === "password" && form.dataset.form === "register") {
            const confirmation = form.elements.confirmPassword;
            if (confirmation.value) {
                setFieldError(form, confirmation, confirmation.value === input.value ? "" : "Passwords do not match.");
            }
        }
        status.textContent = "";
    });

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        status.textContent = "";

        if (!validateForm(form)) {
            return;
        }

        status.textContent = form.dataset.form === "login"
            ? "Form validated for demonstration. Authentication is not connected, and no credentials were sent or stored."
            : "Form validated for demonstration. No account was created, and no personal information was sent or stored.";
    });
});

document.querySelectorAll("[data-demo-link]").forEach((link) => {
    link.addEventListener("click", (event) => {
        event.preventDefault();
        const form = link.closest(".auth-card");
        const status = form.querySelector("[data-form-status]");
        status.textContent = "This link is a demonstration placeholder and is not connected to a service.";
    });
});
