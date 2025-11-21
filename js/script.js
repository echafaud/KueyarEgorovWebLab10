document.addEventListener('DOMContentLoaded', () => {
  const ctaButton = document.querySelector('.cta-button');
  if (ctaButton) {
    ctaButton.addEventListener('click', () => {
      ctaButton.style.backgroundColor = '#499cf1';
      ctaButton.style.color = 'white';
      ctaButton.style.transform = 'scale(1.05)';
      ctaButton.textContent = 'Спасибо!';
    });
  }
  const featureBoxes = document.querySelectorAll('.feature-box');
  featureBoxes.forEach(box => {
    box.addEventListener('click', () => {
      box.classList.toggle('highlighted');
    });
  });
  const subForm = document.getElementById('subscription-form');
  const subName = document.getElementById('sub-name');
  const subEmail = document.getElementById('sub-email');
  const subInterest = document.getElementById('sub-interest');
  const subSuccess = document.getElementById('subscription-success');
  const nameError = document.getElementById('name-error');
  const emailError = document.getElementById('email-error');
  const interestError = document.getElementById('interest-error');
  const frequencyError = document.getElementById('frequency-error');

  if (subForm) {
    subForm.addEventListener('submit', (event) => {
      event.preventDefault();
      let isValid = true;
      nameError.textContent = '';
      emailError.textContent = '';
      interestError.textContent = '';
      frequencyError.textContent = '';
      subSuccess.textContent = '';
      if (subName.value.trim() === '') {
        nameError.textContent = 'Пожалуйста, введите ваше имя.';
        isValid = false;
      }
      const emailPattern = /\S+@\S+\.\S+/;
      if (subEmail.value.trim() === '') {
        emailError.textContent = 'Пожалуйста, введите ваш E-mail.';
        isValid = false;
      } else if (!emailPattern.test(subEmail.value)) {
        emailError.textContent = 'Пожалуйста, введите корректный E-mail.';
        isValid = false;
      }
      if (subInterest.value === '') {
        interestError.textContent = 'Пожалуйста, выберите тему.';
        isValid = false;
      }
      const selectedFrequency = document.querySelector('input[name="frequency"]:checked');
      if (!selectedFrequency) {
        frequencyError.textContent = 'Пожалуйста, выберите частоту.';
        isValid = false;
      }
      if (isValid) {
        const formData = {
          name: subName.value,
          email: subEmail.value,
          interest: subInterest.value,
          frequency: selectedFrequency.value
        };
        localStorage.setItem('subscriptionData', JSON.stringify(formData));
        subSuccess.textContent = `Спасибо, ${formData.name}! Вы успешно подписаны.`;
        subForm.reset();
      }
    });
  }
});
