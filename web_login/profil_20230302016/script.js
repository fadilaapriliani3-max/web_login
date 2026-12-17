  // 1. Login (akun demo)
  const formLogin = document.getElementById('formLogin');
  if (formLogin) {
    formLogin.addEventListener('submit', (e) => {
      e.preventDefault(); // cegah halaman memuat ulang
      const user = document.getElementById('username').value.trim();
      const pass = document.getElementById('password').value;
      if (user === 'admin' && pass === '12345') {
        sessionStorage.setItem('login', 'ya');
        location.href = 'portfolio.html';
      } else {
        document.getElementById('pesan').textContent = 'Username atau password salah.';
      }
    });
  }

  // 2. Menu di ponsel
  const tombolMenu = document.getElementById('tombolMenu');
  if (tombolMenu) {
    const menu = document.getElementById('menu');
    tombolMenu.addEventListener('click', () => {
      tombolMenu.setAttribute('aria-expanded', menu.classList.toggle('buka'));
    });
    menu.addEventListener('click', () => {
      menu.classList.remove('buka');
      tombolMenu.setAttribute('aria-expanded', false);
    });
    // 3. Logout
    document.getElementById('logout').addEventListener('click', () => {
      sessionStorage.removeItem('login');
      location.href = 'index.html';
    });
  }
