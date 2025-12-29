class ContactForm {
    constructor() {
        this.form = document.getElementById('contactForm');
        this.submitBtn = document.getElementById('submitBtn');
        this.successMsg = document.getElementById('successMessage');
        
        this.inputs = {
            firstName: document.getElementById('firstName'),
            lastName: document.getElementById('lastName'),
            email: document.getElementById('email'),
            phone: document.getElementById('phone'),
            message: document.getElementById('message')
        };
        
        this.errors = {};
        Object.keys(this.inputs).forEach(key => {
            this.errors[key] = document.getElementById(key + 'Error');
        });
        
        this.init();
    }
    
    init() {
        // Real-time validation on input/blur
        Object.values(this.inputs).forEach(input => {
            input.addEventListener('input', () => this.validateField(input));
            input.addEventListener('blur', () => this.validateField(input));
        });
        
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
    }
    
    validateField(input) {
        const fieldName = input.id;
        const errorEl = this.errors[fieldName];
        errorEl.textContent = '';
        errorEl.classList.remove('show');
        
        let isValid = true;
        let errorMsg = '';
        
        switch(fieldName) {
            case 'firstName':
            case 'lastName':
                if (!input.value.trim()) {
                    errorMsg = `${fieldName.replace('Name', ' name')} is required.`;
                    isValid = false;
                }
                break;
                
            case 'email':
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!input.value) {
                    errorMsg = 'Email is required.';
                    isValid = false;
                } else if (!emailRegex.test(input.value)) {
                    errorMsg = 'Please enter a valid email address.';
                    isValid = false;
                }
                break;
                
            case 'phone':
                const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
                if (!input.value) {
                    errorMsg = 'Phone number is required.';
                    isValid = false;
                } else if (!phoneRegex.test(input.value.replace(/\s/g, ''))) {
                    errorMsg = 'Please enter a valid phone number.';
                    isValid = false;
                }
                break;
        }
        
        if (!isValid) {
            errorEl.textContent = errorMsg;
            errorEl.classList.add('show');
        }
        
        this.toggleSubmitButton();
    }
    
    toggleSubmitButton() {
        const allValid = Object.values(this.inputs).every(input => {
            return input.value.trim() || !input.hasAttribute('required');
        });
        this.submitBtn.disabled = !allValid;
    }
    
    handleSubmit(e) {
        e.preventDefault();
        
        // Final validation check
        let isFormValid = true;
        Object.keys(this.inputs).forEach(key => {
            if (this.inputs[key].hasAttribute('required')) {
                this.validateField(this.inputs[key]);
                if (this.errors[key].textContent) isFormValid = false;
            }
        });
        
        if (isFormValid) {
            this.showSuccess();
            this.form.reset();
            Object.values(this.errors).forEach(el => {
                el.textContent = '';
                el.classList.remove('show');
            });
        }
    }
    
    showSuccess() {
        this.successMsg.style.display = 'block';
        this.submitBtn.disabled = true;
        setTimeout(() => {
            this.successMsg.style.display = 'none';
        }, 5000);
    }
}

// Initialize when DOM loads
document.addEventListener('DOMContentLoaded', () => new ContactForm());