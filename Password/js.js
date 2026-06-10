const passwordInput = document.getElementById('password');
const toggleButton = document.querySelector('.toggle');
const submitButton = document.querySelector('.submit');
const messageBox = document.getElementById('message');
const typedPasswordText = document.getElementById('typed-password');
const statusLabel = document.getElementById('status-label');
const legendRows = document.querySelectorAll('.legend-table tbody tr');

const correctPassword = 'Parola123!';

function levenshteinDistance(a, b) {
  const matrix = Array.from({ length: b.length + 1 }, (_, i) => [i]);

  for (let j = 0; j <= a.length; j += 1) {
    matrix[0][j] = j;
  }

  for (let i = 1; i <= b.length; i += 1) {
    for (let j = 1; j <= a.length; j += 1) {
      const cost = a[j - 1] === b[i - 1] ? 0 : 1;
      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1,
        matrix[i][j - 1] + 1,
        matrix[i - 1][j - 1] + cost
      );
    }
  }

  return matrix[b.length][a.length];
}

function showMessage(text, type, icon) {
  messageBox.innerHTML = `<span class="status-icon">${icon}</span>${text}`;
  messageBox.className = `message visible ${type}`;
}

function hideMessage() {
  messageBox.textContent = '';
  messageBox.className = 'message';
}

function togglePassword() {
  const isPassword = passwordInput.type === 'password';
  passwordInput.type = isPassword ? 'text' : 'password';
  toggleButton.textContent = isPassword ? '🙈' : '👁️';
  toggleButton.setAttribute(
    'aria-label',
    isPassword ? 'Ascunde parola' : 'Arată parola'
  );
}

function updatePasswordState() {
  const value = passwordInput.value.trim();

  typedPasswordText.textContent = value || '-';

  if (!value) {
    hideMessage();
    statusLabel.textContent = 'Așteaptă';
    highlightLegendRow('');
    return;
  }

  if (value === correctPassword) {
    statusLabel.textContent = 'Corectă';
    highlightLegendRow('success');
    showMessage(`Parolă corectă. Ai scris: ${value}`, 'success', '✔️');
    return;
  }

  const distance = levenshteinDistance(value, correctPassword);
  const almost = distance <= 1 || (value.length === correctPassword.length && distance === 2);

  if (almost) {
    statusLabel.textContent = 'Aproape corectă';
    highlightLegendRow('almost');
    showMessage(`Parolă aproape corectă. Ai scris: ${value}`, 'almost', '✔️');
  } else {
    statusLabel.textContent = 'Greșită';
    highlightLegendRow('error');
    showMessage(`Parolă greșită. Ai scris: ${value}`, 'error', '✖️');
  }
}

function highlightLegendRow(state) {
  legendRows.forEach((row) => {
    row.classList.toggle('active', row.dataset.state === state);
  });
}

if (toggleButton) {
  toggleButton.addEventListener('click', togglePassword);
}
submitButton.addEventListener('click', updatePasswordState);
passwordInput.addEventListener('input', updatePasswordState);
passwordInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    event.preventDefault();
    updatePasswordState();
  }
});
