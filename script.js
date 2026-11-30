
// ONE WAY BET - FRONTEND JAVASCRIPT
// Demo version - no backend connected



//  SELECT HTML ELEMENTS
const authOverlay = document.getElementById("authOverlay");
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

const authTitle = document.getElementById("authTitle");
const authDescription = document.getElementById("authDescription");
const authSwitch = document.getElementById("authSwitch");
const authMessage = document.getElementById("authMessage");

const authButtons = document.getElementById("authButtons");
const userArea = document.getElementById("userArea");
const userGreeting = document.getElementById("userGreeting");


//  OPEN AND CLOSE LOGIN / REGISTER POPUP

function openAuth(type = "login") {
    authOverlay.classList.add("active");
    showAuthForm(type);
    authMessage.textContent = "";
}

function closeAuth() {
    authOverlay.classList.remove("active");
}

document.querySelector(".login-btn")?.addEventListener("click", () => {
    openAuth("login");
});

document.querySelector(".register-btn")?.addEventListener("click", () => {
    openAuth("register");
});

document.getElementById("closeAuth")?.addEventListener("click", closeAuth);

authOverlay?.addEventListener("click", (event) => {
    if (event.target === authOverlay) {
        closeAuth();
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeAuth();
    }
});


//  SWITCH BETWEEN LOGIN AND REGISTER

function showAuthForm(type) {
    const isRegister = type === "register";

    loginForm.hidden = isRegister;
    registerForm.hidden = !isRegister;

    authTitle.textContent = isRegister ? "Create Account" : "Welcome Back";

    authDescription.textContent = isRegister
        ? "Join SURE PLUG BET today."
        : "Login to your account to continue.";

    authSwitch.innerHTML = isRegister
        ? 'Already have an account? <button type="button" id="switchToLogin">Login</button>'
        : 'New to SURE PLUG BET? <button type="button" id="switchToRegister">Register</button>';

    document.getElementById("switchToLogin")?.addEventListener("click", () => {
        showAuthForm("login");
        authMessage.textContent = "";
    });

    document.getElementById("switchToRegister")?.addEventListener("click", () => {
        showAuthForm("register");
        authMessage.textContent = "";
    });
}


//  PASSWORD SHOW / HIDE

document.querySelectorAll(".toggle-password").forEach((button) => {
    button.addEventListener("click", () => {
        const targetId = button.dataset.target;
        const passwordInput = document.getElementById(targetId);

        if (!passwordInput) return;

        if (passwordInput.type === "password") {
            passwordInput.type = "text";
            button.textContent = "Hide";
        } else {
            passwordInput.type = "password";
            button.textContent = "Show";
        }
    });
});


//  DEMO ACCOUNT STORAGE


function getAccounts() {
    try {
        return JSON.parse(localStorage.getItem("owb_demo_accounts")) || [];
    } catch {
        return [];
    }
}

function saveAccounts(accounts) {
    localStorage.setItem("owb_demo_accounts", JSON.stringify(accounts));
}


// REGISTER NEW ACCOUNT

registerForm?.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("registerName").value.trim();
    const email = document.getElementById("registerEmail").value.trim().toLowerCase();
    const password = document.getElementById("registerPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const ageConfirmed = document.getElementById("ageConfirm").checked;

    if (!name || !email || !password || !confirmPassword) {
        authMessage.textContent = "Please complete all fields.";
        return;
    }

    if (!ageConfirmed) {
        authMessage.textContent = "You must confirm that you are 18 or older.";
        return;
    }

    if (password.length < 8) {
        authMessage.textContent = "Password must contain at least 8 characters.";
        return;
    }

    if (password !== confirmPassword) {
        authMessage.textContent = "Passwords do not match.";
        return;
    }

    const accounts = getAccounts();

    const existingAccount = accounts.find((account) => account.email === email);

    if (existingAccount) {
        authMessage.textContent = "This email is already registered.";
        return;
    }

    accounts.push({
        name: name,
        email: email,
        password: password
    });

    saveAccounts(accounts);

    authMessage.textContent = "Account created successfully! You can now login.";
    registerForm.reset();

    setTimeout(() => {
        showAuthForm("login");
        authMessage.textContent = "Your demo account is ready. Please login.";
    }, 1200);
});


//  LOGIN

loginForm?.addEventListener("submit", (event) => {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;

    const accounts = getAccounts();

    const account = accounts.find((user) =>
        user.email === email && user.password === password
    );

    if (!account) {
        authMessage.textContent = "Incorrect email or password.";
        return;
    }

    sessionStorage.setItem("owb_current_user", JSON.stringify({
        name: account.name,
        email: account.email
    }));

    loginForm.reset();
    authMessage.textContent = "";

    closeAuth();
    updateUserDisplay();
});


// UPDATE USER DISPLAY

function updateUserDisplay() {
    const currentUser = sessionStorage.getItem("owb_current_user");

    if (currentUser) {
        const user = JSON.parse(currentUser);

        authButtons.hidden = true;
        userArea.hidden = false;

        userGreeting.textContent = `Hello, ${user.name}`;
    } else {
        authButtons.hidden = false;
        userArea.hidden = true;
    }
}


//  LOGOUT

document.getElementById("logoutBtn")?.addEventListener("click", () => {
    sessionStorage.removeItem("owb_current_user");
    updateUserDisplay();
});


//  EXPLORE SPORTS BUTTON

document.getElementById("exploreBtn")?.addEventListener("click", () => {
    document.getElementById("sports")?.scrollIntoView({
        behavior: "smooth"
    });
});


//  BET SLIP

let betSelections = [];

const slipSelections = document.getElementById("slipSelections");
const slipCount = document.getElementById("slipCount");
const totalOddsElement = document.getElementById("totalOdds");
const potentialReturnElement = document.getElementById("potentialReturn");
const stakeInput = document.getElementById("stake");
const betMessage = document.getElementById("betMessage");


// Add or remove an odd from the bet slip

document.querySelectorAll(".odd-btn").forEach((button) => {
    button.addEventListener("click", () => {
        const match = button.dataset.match;
        const selection = button.dataset.selection;
        const odd = Number(button.dataset.odd);

        if (!match || !selection || !Number.isFinite(odd) || odd <= 1) {
            return;
        }

        const existingIndex = betSelections.findIndex(
            (item) => item.match === match
        );

        if (
            existingIndex !== -1 &&
            betSelections[existingIndex].selection === selection
        ) {
            betSelections.splice(existingIndex, 1);
            button.classList.remove("selected");
        } else {
            if (existingIndex !== -1) {
                const oldSelection = betSelections[existingIndex];

                document.querySelectorAll(".odd-btn").forEach((item) => {
                    if (
                        item.dataset.match === oldSelection.match &&
                        item.dataset.selection === oldSelection.selection
                    ) {
                        item.classList.remove("selected");
                    }
                });

                betSelections.splice(existingIndex, 1);
            }

            betSelections.push({
                match,
                selection,
                odd
            });

            button.classList.add("selected");
        }

        updateBetSlip();
    });
});


//  CALCULATE BET SLIP

function updateBetSlip() {
    slipSelections.innerHTML = "";

    betSelections.forEach((item) => {
        const slipItem = document.createElement("div");

        slipItem.className = "slip-item";

        const matchName = document.createElement("span");
        matchName.textContent = item.match;

        const selectionName = document.createElement("span");
        selectionName.textContent = `${item.selection} @ ${item.odd}`;

        slipItem.append(matchName, selectionName);
        slipSelections.appendChild(slipItem);
    });

    slipCount.textContent = betSelections.length;

    const totalOdds = betSelections.reduce(
        (total, item) => total * item.odd,
        1
    );

    totalOddsElement.textContent = betSelections.length
        ? totalOdds.toFixed(2)
        : "0.00";

    calculatePotentialReturn();
}


//  POTENTIAL RETURN

function calculatePotentialReturn() {
    const stake = Number(stakeInput.value);

    const totalOdds = betSelections.reduce(
        (total, item) => total * item.odd,
        1
    );

    const potentialReturn =
        betSelections.length && Number.isFinite(stake) && stake > 0
            ? stake * totalOdds
            : 0;

    potentialReturnElement.textContent =
        `₦${potentialReturn.toLocaleString("en-NG", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        })}`;
}

stakeInput?.addEventListener("input", calculatePotentialReturn);


//  CLEAR BET SLIP

document.getElementById("clearSlip")?.addEventListener("click", () => {
    betSelections = [];

    document.querySelectorAll(".odd-btn").forEach((button) => {
        button.classList.remove("selected");
    });

    updateBetSlip();
    betMessage.textContent = "";
});


//  PLACE DEMO BET

document.getElementById("placeBet")?.addEventListener("click", () => {
    const currentUser = sessionStorage.getItem("owb_current_user");
    const stake = Number(stakeInput.value);

    if (!currentUser) {
        betMessage.textContent = "Please login before continuing.";
        openAuth("login");
        return;
    }

    if (betSelections.length === 0) {
        betMessage.textContent = "Please select at least one odd.";
        return;
    }

    if (!Number.isFinite(stake) || stake <= 0) {
        betMessage.textContent = "Enter a valid stake amount.";
        return;
    }

    betMessage.textContent =
        "Demo only: no real bet has been placed and no money has been deducted.";
});


//  START THE WEBSITE

updateUserDisplay();
updateBetSlip();

console.log("ONE WAY BET JavaScript loaded successfully.");