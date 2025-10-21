const form = document.getElementById('signupForm');
const fields = {
    name: document.getElementById('name'),
    email: document.getElementById('email'),
    password: document.getElementById('password'),
    phone: document.getElementById('phone'),
    companyToggle: document.getElementById('companyToggle'),
    company: document.getElementById('company'),
    hp: document.getElementById('hp')
};
const errorEls = {
    name: document.getElementById('nameError'),
    email: document.getElementById('emailError'),
    password: document.getElementById('passwordError'),
    phone: document.getElementById('phoneError'),
    company: document.getElementById('companyError')
};
const companySection = document.getElementById('companyFields');
const summary = document.getElementById('error-summary');
const clearBtn = document.getElementById('clearBtn');

// Toggle company fields
fields.companyToggle.addEventListener('change', () => {
    companySection.hidden = !fields.companyToggle.checked;
    if (!companySection.hidden) fields.company.setAttribute('required', '');
    else {
        fields.company.removeAttribute('required');
        errorEls.company.textContent = '';
    }
});

// Debounce utility to limit validation frequency
function debounce(fn, wait = 250) {
    let timeout; return (...args) => { clearTimeout(timeout); timeout = setTimeout(() => fn(...args), wait); };
}

// Field validation rules
function validateName() {
    const el = fields.name;
    el.setCustomValidity('');
    if (el.validity.valueMissing) el.setCustomValidity('Name is required.');
    else if (el.value.trim().length < 2) el.setCustomValidity('Name must be at least 2 characters.');
    errorEls.name.textContent = el.validationMessage;
    el.setAttribute('aria-invalid', String(!el.checkValidity()));
    return el.checkValidity();
}
function validateEmail() {
    const el = fields.email;
    el.setCustomValidity('');
    if (el.validity.valueMissing) el.setCustomValidity('Email is required.');
    else if (el.validity.typeMismatch) el.setCustomValidity('Enter a valid email address.');
    errorEls.email.textContent = el.validationMessage;
    el.setAttribute('aria-invalid', String(!el.checkValidity()));
    return el.checkValidity();
}
function validatePassword() {
    const el = fields.password;
    el.setCustomValidity('');
    if (el.validity.valueMissing) el.setCustomValidity('Password is required.');
    else if (el.validity.tooShort) el.setCustomValidity('Password must be at least 8 characters.');
    else if (!/(?=.*[A-Z])(?=.*[a-z])(?=.*\d)/.test(el.value)) el.setCustomValidity('Add upper, lower, and a number.');
    errorEls.password.textContent = el.validationMessage;
    el.setAttribute('aria-invalid', String(!el.checkValidity()));
    return el.checkValidity();
}
function validatePhone() {
    const el = fields.phone;
    el.setCustomValidity('');
    if (el.value && !el.checkValidity()) el.setCustomValidity('Phone format example: +358 40 123 4567');
    errorEls.phone.textContent = el.validationMessage;
    el.setAttribute('aria-invalid', String(!el.checkValidity()));
    return el.checkValidity();
}
function validateCompany() {
    if (companySection.hidden) return true;
    const el = fields.company;
    el.setCustomValidity('');
    if (el.validity.valueMissing) el.setCustomValidity('Company name is required when registering as a company.');
    errorEls.company.textContent = el.validationMessage;
    el.setAttribute('aria-invalid', String(!el.checkValidity()));
    return el.checkValidity();
}

// Live validation with debounce
fields.name.addEventListener('input', debounce(validateName, 150));
fields.email.addEventListener('input', debounce(validateEmail, 150));
fields.password.addEventListener('input', debounce(validatePassword, 150));
fields.phone.addEventListener('input', debounce(validatePhone, 150));
fields.company.addEventListener('input', debounce(validateCompany, 150));

// Error summary builder
function buildSummary() {
    const problems = [];
    if (!fields.name.checkValidity()) problems.push('Name: ' + fields.name.validationMessage);
    if (!fields.email.checkValidity()) problems.push('Email: ' + fields.email.validationMessage);
    if (!fields.password.checkValidity()) problems.push('Password: ' + fields.password.validationMessage);
    if (!fields.phone.checkValidity()) problems.push('Phone: ' + fields.phone.validationMessage);
    if (!companySection.hidden && !fields.company.checkValidity()) problems.push('Company: ' + fields.company.validationMessage);
    if (problems.length) {
        summary.classList.remove('visually-hidden');
        summary.innerHTML = 'Please fix the following: ' + problems.join('') + '';
    } else {
        summary.classList.add('visually-hidden');
        summary.innerHTML = '';
    }
}

// Autosave and restore
const STORAGE_KEY = 'ws5-signup';
function saveDraft() {
    const data = {
        name: fields.name.value,
        email: fields.email.value,
        phone: fields.phone.value,
        password: fields.password.value,
        companyToggle: fields.companyToggle.checked,
        company: fields.company.value
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}
function restoreDraft() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return;
        const d = JSON.parse(raw);
        fields.name.value = d.name || '';
        fields.email.value = d.email || '';
        fields.phone.value = d.phone || '';
        fields.password.value = d.password || '';
        fields.companyToggle.checked = Boolean(d.companyToggle);
        companySection.hidden = !fields.companyToggle.checked;
        fields.company.value = d.company || '';
    } catch {}
}

['input', 'change'].forEach(evt => form.addEventListener(evt, debounce(saveDraft, 300)));
restoreDraft();

// Clear form
clearBtn.addEventListener('click', () => {
    form.reset();
    localStorage.removeItem(STORAGE_KEY);
    Object.values(errorEls).forEach(e => e.textContent = '');
    companySection.hidden = true;
    buildSummary();
});

// Submit with client-side checks and safe demo POST
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const ok = validateName() && validateEmail() && validatePassword() && validatePhone() && validateCompany();
    buildSummary();
    const firstInvalid = form.querySelector('[aria-invalid="true"]');
    if (!ok && firstInvalid) { firstInvalid.focus(); return; }
    if (fields.hp.value) {
        alert('Submission blocked.');
        return;
    }
    const payload = {
        name: fields.name.value,
        email: fields.email.value,
        phone: fields.phone.value,
        company: fields.companyToggle.checked ? fields.company.value : '',
        time: new Date().toISOString()
    };
    try {
        const res = await fetch('https://jsonplaceholder.typicode.com/posts', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        const data = await res.json();
        alert('Submitted. Demo id: ' + data.id);
    } catch (err) {
        alert('Network error. Please try again.');
    }
});