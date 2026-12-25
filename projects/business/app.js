document.querySelector('form').onsubmit = event => {
  event.preventDefault();
  const seats = document.querySelector('input').valueAsNumber;
  document.querySelector('[role=status]').textContent = 'Sample total ₹' + seats*500 + ' · No booking was submitted.';
};
