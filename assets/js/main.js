//html element
let signupNameInput = document.getElementById("signupName");
let signupEmailInput = document.getElementById("signupEmail");
let signupPasswordInput = document.getElementById("signupPassword");
let errorMsg = document.getElementById("errorMsg");
let signupBtn = document.querySelector(".signup");
let signinEmailInput = document.getElementById("signinEmail");
let signinPasswordInput = document.getElementById("signinPassword");
let loginBtn = document.querySelector(".login");
let homeusernameInput = document.getElementById("username")
const logoutBtn = document.getElementById("logoutBtn");

//variables
let signupList = JSON.parse(localStorage.getItem("signupList")) || [];

//Regax
let nameRegax = /^\w{2,}/
let emailRegax = /^\w{3,}@\w+\.\w{2,4}$/;
let passRegax = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).{8,20}$/;


//function
function addUser() {
  let isvalid = validation(nameRegax, signupNameInput) && validation(emailRegax, signupEmailInput) && validation(passRegax, signupPasswordInput);
  if (isvalid) {
    const user = {
      userName: signupNameInput.value,
      userEmail: signupEmailInput.value,
      userPass: signupPasswordInput.value,
    }
    signupList.push(user);
    localStorage.setItem("signupList", JSON.stringify(signupList));
    clear();
    Swal.fire({
      title: "success!",
      icon: "success",
    });
    window.location.href = "index.html";
  }
  else {
    Swal.fire({
      icon: "error",
      title: "Form Error",
      text: "Please fix the highlighted fields before signing up.",
      confirmButtonColor: "#dc3545",
      background: "#1e1e2d",
      color: "#fff",
    });
  }
}
if (signupBtn) {
  signupBtn.addEventListener("click", function (e) {
    e.preventDefault();
    addUser();
  });

  signupNameInput.addEventListener("input", () => validation(nameRegax, signupNameInput));
  signupEmailInput.addEventListener("input", () => validation(emailRegax, signupEmailInput));
  signupPasswordInput.addEventListener("input", () => validation(passRegax, signupPasswordInput));
}


function validation(rejax, input) {
  const value = input.value.trim();

  if (!rejax.test(value)) {
    input.classList.add("is-invalid");
    input.classList.remove("is-valid");

    if (input.id === "signupName")
      input.nextElementSibling.textContent = "Name must be at least 2 characters.";
    else if (input.id === "signupEmail")
      input.nextElementSibling.textContent = "Please enter a valid email address.";
    else if (input.id === "signupPassword")
      input.nextElementSibling.textContent =
        "Password must contain uppercase, lowercase, number, and a special character.";

    input.nextElementSibling.classList.remove("invisible");
    input.nextElementSibling.classList.add("visible");
    return false;
  }
  // 2. Check duplicates
  let duplicate = false;
  for (let i = 0; i < signupList.length; i++) {
    if (
      (input.id === "signupName" && signupList[i].userName === value) ||
      (input.id === "signupEmail" && signupList[i].userEmail === value) ||
      (input.id === "signupPassword" && signupList[i].userPass === value)
    ) {
      duplicate = true;
      break;
    }
  }

  if (duplicate) {
    input.classList.add("is-invalid");
    input.classList.remove("is-valid");
    if (input.id === "signupName")
      input.nextElementSibling.textContent = "This name already exists. Choose another.";
    else if (input.id === "signupEmail")
      input.nextElementSibling.textContent = "This email is already registered.";
    else if (input.id === "signupPassword")
      input.nextElementSibling.textContent = "This password is already in use.";

    input.nextElementSibling.classList.remove("invisible");
    input.nextElementSibling.classList.add("visible");
    return false;
  }

  // 3. Valid case
  input.classList.add("is-valid");
  input.classList.remove("is-invalid");
  input.nextElementSibling.classList.remove("visible");
  input.nextElementSibling.classList.add("invisible");
  return true;
}


function clear() {
  signupNameInput.value = '';
  signupEmailInput.value = '';
  signupPasswordInput.value = ''
  signupNameInput.classList.remove("is-valid");
  signupEmailInput.classList.remove("is-valid");
  signupPasswordInput.classList.remove("is-valid");
}



//login
function loginValidation() {
  let found = false;

  for (let i = 0; i < signupList.length; i++) {
    if (
      signinEmailInput.value === signupList[i].userEmail &&
      signinPasswordInput.value === signupList[i].userPass
    ) {
      found = true;
      localStorage.setItem("currentUser", JSON.stringify(signupList[i]));
      localStorage.setItem("currentUserIndex", i);
      window.location.href = "home.html";
      break;
    }
  }

  if (!found) {
    Swal.fire({
      icon: 'error',
      title: 'Login Failed',
      text: 'Invalid email or password! Please try again.',
      confirmButtonColor: '#0dcaf0',
      background: '#1e1e2d',
      color: '#fff'
    });


  }
}

if (loginBtn) {
  loginBtn.addEventListener("click", (e) => {
    e.preventDefault();
    loginValidation();
  });
}
//home
if (homeusernameInput) {
  const homeuser = JSON.parse(localStorage.getItem("currentUser"));
  const currentUserIndex = Number(localStorage.getItem("currentUserIndex"));

  if (homeuser) {
    homeusernameInput.textContent = `Welcome, ${homeuser.userName}! 👋`;
  } else {
    window.location.href = "index.html";
  }
  // Logout button 
  if (logoutBtn) {
    logoutBtn.addEventListener("click", (e) => {
      e.preventDefault();
      deletUser(currentUserIndex);
      window.location.href = "sign-up.html";
    });
  }
}
function deletUser(index) {
  index = Number(index);
  signupList.splice(index, 1);
  localStorage.setItem("signupList", JSON.stringify(signupList));
}
