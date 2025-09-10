let pswrd = document.getElementById('pswrd');
let toggleBtn = document.getElementById('toggleBtn');
let msg = document.getElementById('msg');
let toggleBtn2 = document.getElementById('toggleBtn2');
let pswrd2 = document.getElementById('pswrd2');
let signupbtn = document.getElementById('signupbtn');
let ph = document.getElementById('ph');
let msgContainer = document.getElementById('msg-container');

// show/hide password (first field)
toggleBtn.onclick = function () {
  if (pswrd.type === 'password') {
    pswrd.setAttribute('type', 'text');
    toggleBtn.classList.add('hide');
  } else {
    pswrd.setAttribute('type', 'password');
    toggleBtn.classList.remove('hide');
  }
};

// show/hide password (confirm field)
toggleBtn2.onclick = function () {
  if (pswrd2.type === 'password') {
    pswrd2.setAttribute('type', 'text');
    toggleBtn2.classList.add('hide');
  } else {
    pswrd2.setAttribute('type', 'password');
    toggleBtn2.classList.remove('hide');
  }
};

// Elements for validation messages
let minilength = document.getElementById('length');
let alphanumeric = document.getElementById('number'); // reuse "number" li for alphanumeric rule

// 🔑 Validate password complexity
function validatePasswordComplexity(data) {
  const hasAlpha = /[A-Za-z]/.test(data);
  const hasNumber = /[0-9]/.test(data);
  const length = data.length >= 8;

  // length check
  if (length) {
    minilength.classList.add('valid');
  } else {
    minilength.classList.remove('valid');
  }

  // alphanumeric check
  if (hasAlpha && hasNumber) {
    alphanumeric.classList.add('valid');
  } else {
    alphanumeric.classList.remove('valid');
  }

  // enable/disable signup
  if (hasAlpha && hasNumber && length) {
    signupbtn.setAttribute('type', 'submit');
  } else {
    signupbtn.setAttribute('type', 'button');
  }
}

// ✅ Check if passwords match
function checkPasswordMatch() {
  let pswrdValue = pswrd.value.trim();
  let pswrd2Value = pswrd2.value.trim();

  if (pswrdValue === "" && pswrd2Value === "") {
    msg.textContent = "";
    msgContainer.style.backgroundColor = "transparent";
    signupbtn.setAttribute("type", "button");
    return;
  }

  if (pswrdValue === pswrd2Value) {
    msg.textContent = "Password match";
    msgContainer.style.backgroundColor = "#3ae374";
    signupbtn.setAttribute("type", "submit");
  } else {
    msg.textContent = "Passwords don't match";
    msgContainer.style.backgroundColor = "#ff4d4d";
    signupbtn.setAttribute("type", "button");
  }
}

// live validation
pswrd.addEventListener('input', function () {
  validatePasswordComplexity(pswrd.value);
  checkPasswordMatch();
});

pswrd2.addEventListener('input', checkPasswordMatch);

// 📱 Phone number validation
function validatePhoneNumber() {
  let phoneInput = document.getElementById('phone').value.replace(/\D/g, '');
  
  if (phoneInput.length === 10 && !['0', '1'].includes(phoneInput.charAt(0))) {
    ph.textContent = "Valid phone number";
    ph.style.backgroundColor = "#3ae374";
    ph.style.display = "inline-block";
    ph.classList.add("valid");
    signupbtn.setAttribute("type", "submit");
  } else if (phoneInput.length === 0) {
    ph.style.display = "none";
    ph.textContent = "";
    ph.style.backgroundColor = "transparent";
    signupbtn.setAttribute("type", "button");
  } else {
    ph.textContent = "Invalid phone number";
    ph.style.backgroundColor = "#ff4d4d";
    ph.style.display = "inline-block";
    ph.classList.add("invalid");
    signupbtn.setAttribute("type", "button");
  }
}

document.getElementById('phone').addEventListener('input', validatePhoneNumber);

console.log("Validation logic loaded: Alphanumeric + min 8 chars + phone check.");
