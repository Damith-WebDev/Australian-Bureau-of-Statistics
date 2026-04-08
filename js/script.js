document.addEventListener('DOMContentLoaded', function() {
    
    const form = document.getElementById('censusForm');
    const sections = document.querySelectorAll('.form-section');
    const progressSteps = document.querySelectorAll('.step');
    const nextButtons = document.querySelectorAll('.next-btn');
    const prevButtons = document.querySelectorAll('.prev-btn');
    const numPeopleInput = document.getElementById('numPeople');
    const numAnimalsInput = document.getElementById('numAnimals');
    const peopleContainer = document.getElementById('peopleContainer');
    const animalsContainer = document.getElementById('animalsContainer');
    const personTemplate = document.getElementById('personTemplate');
    const animalTemplate = document.getElementById('animalTemplate');
    const hasElectricVehicle = document.querySelectorAll('input[name="hasElectricVehicle"]');
    const electricVehicleDetails = document.getElementById('electricVehicleDetails');
    const helpIcons = document.querySelectorAll('.help-icon');

   
    let currentSection = 0;

 
    initForm();

    
    nextButtons.forEach(button => {
        button.addEventListener('click', nextSection);
    });

    prevButtons.forEach(button => {
        button.addEventListener('click', prevSection);
    });

    numPeopleInput.addEventListener('change', generatePeopleForms);
    numAnimalsInput.addEventListener('change', generateAnimalForms);

    hasElectricVehicle.forEach(radio => {
        radio.addEventListener('change', toggleElectricVehicleDetails);
    });

    helpIcons.forEach(icon => {
        icon.addEventListener('click', toggleHelp);
    });

    form.addEventListener('submit', validateForm);

   
    function initForm() {
        
        showSection(0);
        
        
        if (numPeopleInput.value) generatePeopleForms();
        if (numAnimalsInput.value) generateAnimalForms();
    }

    function showSection(index) {
      
        sections.forEach(section => {
            section.classList.remove('active');
        });
        
        
        sections[index].classList.add('active');
        
        
        updateProgressSteps(index);
        
        currentSection = index;
    }

    function nextSection() {
        if (validateCurrentSection()) {
            if (currentSection < sections.length - 1) {
                showSection(currentSection + 1);
            }
        }
    }

    function prevSection() {
        if (currentSection > 0) {
            showSection(currentSection - 1);
        }
    }

    function updateProgressSteps(currentIndex) {
        progressSteps.forEach((step, index) => {
            if (index < currentIndex) {
                step.classList.add('completed');
                step.classList.remove('active');
            } else if (index === currentIndex) {
                step.classList.add('active');
                step.classList.remove('completed');
            } else {
                step.classList.remove('active', 'completed');
            }
        });
    }

   
    function generatePeopleForms() {
        const numPeople = parseInt(numPeopleInput.value) || 0;
        peopleContainer.innerHTML = '';
        
        for (let i = 0; i < numPeople; i++) {
            const clone = document.importNode(personTemplate.content, true);
            const personForm = clone.querySelector('.person-form');
            
          
            personForm.querySelector('.person-number').textContent = i + 1;
            
           
            const inputs = personForm.querySelectorAll('input, select, textarea');
            inputs.forEach(input => {
                const originalId = input.id;
                const originalName = input.name;
                
                if (originalId) input.id = `${originalId}_${i}`;
                if (originalName) input.name = `${originalName.replace('[]', '')}_${i}`;
            });
            
            peopleContainer.appendChild(clone);
        }
    }

    function generateAnimalForms() {
        const numAnimals = parseInt(numAnimalsInput.value) || 0;
        animalsContainer.innerHTML = '';
        
        for (let i = 0; i < numAnimals; i++) {
            const clone = document.importNode(animalTemplate.content, true);
            const animalForm = clone.querySelector('.animal-form');
            
       
            animalForm.querySelector('.animal-number').textContent = i + 1;
            
           
            const inputs = animalForm.querySelectorAll('input');
            inputs.forEach(input => {
                const originalId = input.id;
                const originalName = input.name;
                
                if (originalId) input.id = `${originalId}_${i}`;
                if (originalName) input.name = `${originalName.replace('[]', '')}_${i}`;
            });
            
            animalsContainer.appendChild(clone);
        }
    }

   
    function toggleElectricVehicleDetails() {
        const showDetails = document.querySelector('input[name="hasElectricVehicle"]:checked').value === 'Yes';
        electricVehicleDetails.style.display = showDetails ? 'block' : 'none';
    }


    function toggleHelp(event) {
        event.preventDefault();
        const helpId = event.target.getAttribute('data-help');
        const helpText = document.getElementById(helpId);
        helpText.classList.toggle('show');
    }

   
    function validateCurrentSection() {
        const currentSectionElement = sections[currentSection];
        const inputs = currentSectionElement.querySelectorAll('input, select, textarea');
        let isValid = true;
        
        
        clearErrors(currentSectionElement);
        
        
        inputs.forEach(input => {
            if (input.hasAttribute('required') && !input.value.trim()) {
                markAsInvalid(input, 'This field is required');
                isValid = false;
            } else if (input.type === 'email' && !validateEmail(input.value)) {
                markAsInvalid(input, 'Please enter a valid email address');
                isValid = false;
            } else if (input.type === 'tel' && !validatePhone(input.value)) {
                markAsInvalid(input, 'Please enter a valid phone number');
                isValid = false;
            } else if (input.hasAttribute('pattern') && !new RegExp(input.getAttribute('pattern')).test(input.value)) {
                markAsInvalid(input, 'Please enter a valid value');
                isValid = false;
            } else if (input.type === 'number' && input.hasAttribute('min') && parseInt(input.value) < parseInt(input.getAttribute('min'))) {
                markAsInvalid(input, `Value must be at least ${input.getAttribute('min')}`);
                isValid = false;
            } else if (input.type === 'number' && input.hasAttribute('max') && parseInt(input.value) > parseInt(input.getAttribute('max'))) {
                markAsInvalid(input, `Value must be at most ${input.getAttribute('max')}`);
                isValid = false;
            }
        });
        
    
        const radioGroups = currentSectionElement.querySelectorAll('.radio-group');
        radioGroups.forEach(group => {
            const radios = group.querySelectorAll('input[type="radio"]');
            const name = radios[0].name;
            const isRequired = radios[0].hasAttribute('required');
            const isChecked = currentSectionElement.querySelector(`input[name="${name}"]:checked`);
            
            if (isRequired && !isChecked) {
                markAsInvalid(group, 'Please select an option');
                isValid = false;
            }
        });
        
        return isValid;
    }

    function validateForm(event) {
        
        for (let i = 0; i < sections.length; i++) {
            showSection(i);
            if (!validateCurrentSection()) {
                event.preventDefault();
                return;
            }
        }
        
    
        alert('Form submitted successfully!'); 
    }

    function markAsInvalid(element, message) {
        
        const formGroup = element.closest('.form-group') || element;
        formGroup.classList.add('has-error');
        
       
        let errorElement = formGroup.querySelector('.error-message');
        if (!errorElement) {
            errorElement = document.createElement('div');
            errorElement.className = 'error-message';
            formGroup.appendChild(errorElement);
        }
        errorElement.textContent = message;
    }

    function clearErrors(section) {
        const errorElements = section.querySelectorAll('.has-error, .error-message');
        errorElements.forEach(element => {
            element.classList.remove('has-error');
            if (element.classList.contains('error-message')) {
                element.remove();
            }
        });
    }

  
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    function validatePhone(phone) {
        const re = /^[\d\s+\-()]{8,}$/;
        return re.test(phone);
    }
});