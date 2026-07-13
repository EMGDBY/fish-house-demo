const reservationForm = document.getElementById('reservationForm');
const formMessage = document.getElementById('formMessage');

reservationForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = reservationForm.querySelector('input[type="text"]').value.trim();
  formMessage.textContent = name ? `Thank you, ${name}. Your reservation request has been received.` : 'Thank you. Your reservation request has been received.';
  reservationForm.reset();
});
