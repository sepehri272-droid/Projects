const form = document.getElementById('loginForm');
const btn = document.querySelector('.login-btn');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  btn.textContent = 'Logging in...';
  btn.style.opacity = '0.85';

  setTimeout(() => {
    btn.textContent = 'Success ✓';
    btn.style.background = 'linear-gradient(90deg, #10b981, #059669)';
    
    setTimeout(() => {
      btn.textContent = 'Login';
      btn.style.background = '';
      btn.style.opacity = '1';
      form.reset();
    }, 1800);
  }, 1000);
});