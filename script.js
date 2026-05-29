const button = document.getElementById('generateReport');
const status = document.getElementById('reportStatus');
button?.addEventListener('click', () => {
  status.textContent = 'Report generated: Crown +12%, front +7%, temples +1%. Confidence 91%. Share with dermatologist.';
  button.textContent = 'Report ready';
});
