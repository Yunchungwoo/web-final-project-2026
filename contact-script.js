const contactForm = document.getElementById('contact-us-page');
const modal = document.getElementById('default-modal');
const sendBtn = contactForm.querySelector('button[type="button"]');
const closeBtn = modal.querySelector('.modal-close-btn');
const acceptBtn = modal.querySelector('.btn-accept');
const fields = contactForm.querySelectorAll(
    '.float__wrapper input, .float__wrapper textarea'
);

const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

// 빈 값이거나 이메일 형식이 틀리면 입력칸과 에러 문구에 error 클래스를 붙인다
function updateFieldError(input) {
    const value = input.value.trim();
    const invalidEmail = input.type === 'email' && !emailRegex.test(value);
    const isInvalid = value === '' || invalidEmail;
    const errorMessage = contactForm.querySelector(`#${input.id}-error`);

    input.classList.toggle('error', isInvalid);
    errorMessage.classList.toggle('error', isInvalid);

    return isInvalid;
}

fields.forEach(function (input) {
    input.addEventListener('input', function () {
        if (input.classList.contains('error')) {
            updateFieldError(input);
        }
    });
});

sendBtn.addEventListener('click', function () {
    let hasError = false;

    fields.forEach(function (input) {
        if (updateFieldError(input)) {
            hasError = true;
        }
    });
    if (hasError) return;

    contactForm.reset();
    modal.classList.add('open');
});

function closeModal() {
    modal.classList.remove('open');
    sendBtn.focus();
}

closeBtn.addEventListener('click', closeModal);
acceptBtn.addEventListener('click', closeModal);
