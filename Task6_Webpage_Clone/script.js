document.getElementById('hero-btn').addEventListener('click', () => {
    document.getElementById('features').scrollIntoView({ behavior: 'smooth' });
});

const form = document.getElementById('contact-form');
const emailInput = document.getElementById('email');
const emailError = document.getElementById('email-error');
const successMsg = document.getElementById('success-msg');

if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (!emailRegex.test(emailInput.value)) {
            emailError.style.display = 'block';
            successMsg.style.display = 'none';
            emailInput.style.borderColor = '#d68c8c';
        } else {
            emailError.style.display = 'none';
            emailInput.style.borderColor = '#ddd';
            
            successMsg.style.display = 'block';
            form.reset();
            
            setTimeout(() => {
                successMsg.style.display = 'none';
            }, 3000);
        }
    });
}
