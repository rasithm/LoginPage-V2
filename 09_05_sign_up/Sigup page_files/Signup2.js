// signup.js — robust version
document.addEventListener('DOMContentLoaded', function () {

  // element lookups with sensible fallbacks
  const pswrd = document.getElementById('pswrd');
  const pswrd2 = document.getElementById('pswrd2');
  const toggleBtn = document.getElementById('toggleBtn');
  const toggleBtn2 = document.getElementById('toggleBtn2');

  const msg = document.getElementById('msg') || (function(){ let p = document.createElement('p'); p.id='msg'; return p; })();
  const msgContainer = document.getElementById('msg-container') || document.querySelector('.msg-container');
  const signupbtn = document.getElementById('signupbtn') || document.querySelector('.submit-btn');
  const ph = document.getElementById('ph');
  const phoneInputEl = document.getElementById('phone');
  const validation = document.getElementById('validation')

  // validation list items (accepts old id 'number' for backward-compat)
  const minilength = document.getElementById('length');
  const alphanumeric = document.getElementById('alphanumeric') || document.getElementById('number');

  // FLAGS
  let complexityValid = false;
  let passwordsMatch = false;
  let phoneValid = false;

  // helper to enable/disable submit safely
  function updateSubmitState() {
    if (!signupbtn) return;
    if (complexityValid && passwordsMatch && phoneValid) {
      signupbtn.type = 'submit';
      signupbtn.disabled = false;
    } else {
      signupbtn.type = 'button';
      signupbtn.disabled = false; // keep clickable for client-side feedback
    }
  }

  // toggle visibility helpers
  if (toggleBtn && pswrd) {
    toggleBtn.addEventListener('click', function () {
      if (pswrd.type === 'password') {
        pswrd.type = 'text';
        toggleBtn.classList.add('hide');
      } else {
        pswrd.type = 'password';
        toggleBtn.classList.remove('hide');
      }
    });
  }

  if (toggleBtn2 && pswrd2) {
    toggleBtn2.addEventListener('click', function () {
      if (pswrd2.type === 'password') {
        pswrd2.type = 'text';
        toggleBtn2.classList.add('hide');
      } else {
        pswrd2.type = 'password';
        toggleBtn2.classList.remove('hide');
      }
    });
  }
  pswrd.addEventListener('keypress' , () => {
    validation.style.display = 'flex';
  })
  // password complexity: alphanumeric + length >= 8
  function validatePasswordComplexity(value) {
    
    const hasAlpha = /[A-Za-z]/.test(value);
    const hasNumber = /[0-9]/.test(value);
    const lengthOK = value.length >= 8;

    // add/remove "valid" class on li elements if they exist
    if (minilength) {
      if (lengthOK) minilength.classList.add('valid'); else minilength.classList.remove('valid');
    }
    if (alphanumeric) {
      if (hasAlpha && hasNumber) alphanumeric.classList.add('valid'); else alphanumeric.classList.remove('valid');
    }

    complexityValid = (hasAlpha && hasNumber && lengthOK);
    updateSubmitState();
  }

  // check passwords match
  function checkPasswordMatch() {
    const a = (pswrd && pswrd.value || '').trim();
    const b = (pswrd2 && pswrd2.value || '').trim();

    if (a === '' && b === '') {
      if (msg) msg.textContent = '';
      if (msgContainer) msgContainer.style.backgroundColor = 'transparent';
      passwordsMatch = false;
      updateSubmitState();
      return;
    }

    if (a === b && a.length > 0) {
      if (msg) msg.textContent = 'Passwords match';
      if (msgContainer) msgContainer.style.backgroundColor = '#3ae374';
      passwordsMatch = true;
    } else {
      if (msg) msg.textContent = "Passwords don't match";
      if (msgContainer) msgContainer.style.backgroundColor = '#ff4d4d';
      passwordsMatch = false;
    }
    updateSubmitState();
  }

  // phone validation
  function validatePhoneNumber() {
    if (!phoneInputEl || !ph) {
      phoneValid = false;
      updateSubmitState();
      return;
    }
    const cleaned = phoneInputEl.value.replace(/\D/g, '');
    if (cleaned.length === 10 && !['0','1'].includes(cleaned.charAt(0))) {
      ph.textContent = 'Valid phone number';
      ph.style.backgroundColor = '#3ae374';
      ph.style.display = 'inline-block';
      ph.classList.add('valid'); ph.classList.remove('invalid');
      phoneValid = true;
    } else if (cleaned.length === 0) {
      ph.style.display = 'none';
      ph.textContent = '';
      ph.style.backgroundColor = 'transparent';
      ph.classList.remove('valid','invalid');
      phoneValid = false;
    } else {
      ph.textContent = 'Invalid phone number';
      ph.style.backgroundColor = '#ff4d4d';
      ph.style.display = 'inline-block';
      ph.classList.add('invalid'); ph.classList.remove('valid');
      phoneValid = false;
    }
    updateSubmitState();
  }

  // attach event listeners if elements exist
  if (pswrd) pswrd.addEventListener('input', function () { validatePasswordComplexity(pswrd.value); checkPasswordMatch(); });
  if (pswrd2) pswrd2.addEventListener('input', checkPasswordMatch);
  if (phoneInputEl) phoneInputEl.addEventListener('input', validatePhoneNumber);

  // initial run to set UI correctly
  validatePasswordComplexity(pswrd ? pswrd.value : '');
  checkPasswordMatch();
  validatePhoneNumber();

  console.log('Validation logic loaded: Alphanumeric + min 8 chars + phone check.');
});
