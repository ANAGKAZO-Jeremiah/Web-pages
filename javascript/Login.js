(() => {
  const form = document.getElementById('loginForm');
  const submitBtn = document.getElementById('submitBtn');
  const googleBtn = document.getElementById('googleBtn');
  const toast = document.getElementById('toast');

  const showToast = (msg, type = '') => {
    toast.textContent = msg;
    toast.className = 'toast show ' + type;
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => { toast.className = 'toast ' + type; }, 2600);
  };

  const setError = (name, msg) => {
    const el = form.querySelector(`[data-error="${name}"]`);
    if (el) el.textContent = msg || '';
  };

  const validate = ({ email, password }) => {
    const errors = {};
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) errors.email = 'Please enter your email';
    else if (!emailRe.test(email.trim())) errors.email = 'Please enter a valid email';
    else if (email.length > 255) errors.email = 'Email is too long';

    if (!password) errors.password = 'Please enter your password';
    else if (password.length < 6) errors.password = 'Password must be at least 6 characters';
    else if (password.length > 72) errors.password = 'Password is too long';
    return errors;
  };

  const setLoading = (btn, loading, labelText) => {
    if (loading) {
      btn.dataset.original = btn.innerHTML;
      btn.innerHTML = '<span class="spinner"></span><span>' + (labelText || 'Please wait…') + '</span>';
      btn.setAttribute('disabled', 'true');
    } else {
      btn.innerHTML = btn.dataset.original;
      btn.removeAttribute('disabled');
    }
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    setError('email', ''); setError('password', '');
    const data = {
      email: form.email.value,
      password: form.password.value,
    };
    const errors = validate(data);
    if (Object.keys(errors).length) {
      Object.entries(errors).forEach(([k, v]) => setError(k, v));
      return;
    }

    setLoading(submitBtn, true, 'Signing in…');
    // Simulated auth — replace with your API call.
    setTimeout(() => {
      setLoading(submitBtn, false);
      showToast('Welcome back 🌿', 'success');
      console.log('[login] submit', { email: data.email });
    }, 1100);
  });

  googleBtn.addEventListener('click', () => {
    setLoading(googleBtn, true, 'Redirecting…');
    setTimeout(() => {
      setLoading(googleBtn, false);
      showToast('Google sign-in is not wired up in this demo', '');
    }, 900);
  });

  // Subtle parallax on the background blobs
  const blobs = document.querySelectorAll('.blob');
  window.addEventListener('pointermove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5);
    const y = (e.clientY / window.innerHeight - 0.5);
    blobs.forEach((b, i) => {
      const depth = (i + 1) * 12;
      b.style.translate = `${x * depth}px ${y * depth}px`;
    });
  });

  // ===== Theme toggle (persisted) =====
  const themeToggle = document.getElementById('themeToggle');
  const root = document.documentElement;
  const stored = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  root.setAttribute('data-theme', stored || (prefersDark ? 'dark' : 'light'));
  themeToggle.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
  });
})();
