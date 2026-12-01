/**
 * admin.html sayfasının <head> içine eklenecek script
 * Basit client-side koruma — production'da Firebase Auth ile değiştirilmeli
 * 
 * KULLANIM: admin.html'in <head> bölümüne şu satırı ekle:
 * <script src="admin-auth-wrapper.js"></script>
 */

(function () {
  // Oturum kontrolü
  const SESSION_KEY = 'biz_admin_auth';
  const SESSION_DURATION = 8 * 60 * 60 * 1000; // 8 saat

  function isAuthenticated() {
    const session = sessionStorage.getItem(SESSION_KEY);
    if (!session) return false;
    const { timestamp } = JSON.parse(session);
    return Date.now() - timestamp < SESSION_DURATION;
  }

  function showLoginPrompt() {
    document.body.innerHTML = `
      <div style="
        display:flex;align-items:center;justify-content:center;
        min-height:100vh;background:#0f172a;font-family:sans-serif;
      ">
        <div style="
          background:#1e293b;padding:40px;border-radius:12px;
          width:360px;text-align:center;box-shadow:0 20px 60px rgba(0,0,0,.5);
        ">
          <img src="/assets/logo.png" alt="BIZ IT Works" style="height:48px;margin-bottom:24px;">
          <h2 style="color:#f1f5f9;margin:0 0 8px;">Yönetici Girişi</h2>
          <p style="color:#94a3b8;font-size:14px;margin:0 0 24px;">Bu sayfaya erişim kısıtlıdır.</p>
          <input id="admin-pass" type="password" placeholder="Şifre"
            style="
              width:100%;box-sizing:border-box;padding:12px 16px;
              background:#0f172a;border:1px solid #334155;border-radius:8px;
              color:#f1f5f9;font-size:15px;margin-bottom:12px;outline:none;
            "
          >
          <div id="admin-error" style="color:#f87171;font-size:13px;margin-bottom:12px;min-height:20px;"></div>
          <button onclick="checkPassword()" style="
            width:100%;padding:12px;background:#6366f1;border:none;
            border-radius:8px;color:#fff;font-size:15px;cursor:pointer;font-weight:600;
          ">Giriş Yap</button>
        </div>
      </div>
    `;

    document.getElementById('admin-pass').addEventListener('keydown', function (e) {
      if (e.key === 'Enter') checkPassword();
    });
  }

  window.checkPassword = function () {
    // ÖNEMLİ: Bu şifreyi değiştir! Daha iyi çözüm için Firebase Auth kullan.
    const ADMIN_PASS_HASH = 'biz2026admin'; // <-- DEĞİŞTİR
    const input = document.getElementById('admin-pass').value;
    const errorEl = document.getElementById('admin-error');

    if (input === ADMIN_PASS_HASH) {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify({ timestamp: Date.now() }));
      location.reload();
    } else {
      errorEl.textContent = 'Hatalı şifre. Tekrar deneyin.';
      document.getElementById('admin-pass').value = '';
    }
  };

  if (!isAuthenticated()) {
    document.addEventListener('DOMContentLoaded', showLoginPrompt);
  }
})();
