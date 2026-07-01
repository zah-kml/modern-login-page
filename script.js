"use strict";

/* ============================================================
   SELECTORS
   ============================================================ */
const form      = document.getElementById("loginForm");
const btnSubmit = document.getElementById("btnSubmit");
const toast     = document.getElementById("toast");

const fieldUser = document.getElementById("fieldUsername");
const fieldPass = document.getElementById("fieldPassword");

const inputUser = document.getElementById("username");
const inputPass = document.getElementById("password");

const errUser   = document.getElementById("usernameError");
const errPass   = document.getElementById("passwordError");

const togglePw  = document.getElementById("togglePw");
const iconEye   = document.getElementById("iconEye");

/* ============================================================
   PASSWORD TOGGLE
   ============================================================ */
const ICON_EYE = `
  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
  <circle cx="12" cy="12" r="3"/>
`;

const ICON_EYE_OFF = `
  <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8
           a18.45 18.45 0 0 1 5.06-5.94"/>
  <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8
           a18.5 18.5 0 0 1-2.16 3.19"/>
  <line x1="1" y1="1" x2="23" y2="23"/>
`;

togglePw.addEventListener("click", () => {
  const isHidden = inputPass.type === "password";
  inputPass.type = isHidden ? "text" : "password";
  iconEye.innerHTML = isHidden ? ICON_EYE_OFF : ICON_EYE;
  togglePw.setAttribute("aria-label", isHidden ? "Sembunyikan sandi" : "Tampilkan sandi");
});

/* ============================================================
   VALIDATION
   ============================================================ */
function clearError(field, errEl) {
  field.classList.remove("has-error");
  errEl.textContent = "";
}

function setError(field, errEl, msg) {
  field.classList.add("has-error");
  errEl.textContent = msg;
  return false;
}

function validateUsername() {
  const val = inputUser.value.trim();
  if (!val)         return setError(fieldUser, errUser, "Username wajib diisi.");
  if (val.length < 3) return setError(fieldUser, errUser, "Minimal 3 karakter.");
  clearError(fieldUser, errUser);
  return true;
}

function validatePassword() {
  const val = inputPass.value;
  if (!val)         return setError(fieldPass, errPass, "Sandi wajib diisi.");
  if (val.length < 6) return setError(fieldPass, errPass, "Minimal 6 karakter.");
  clearError(fieldPass, errPass);
  return true;
}

inputUser.addEventListener("blur",  validateUsername);
inputPass.addEventListener("blur",  validatePassword);
inputUser.addEventListener("input", () => clearError(fieldUser, errUser));
inputPass.addEventListener("input", () => clearError(fieldPass, errPass));

/* ============================================================
   TOAST
   ============================================================ */
let toastTimer = null;

function showToast(msg, type = "") {
  clearTimeout(toastTimer);
  toast.textContent = msg;
  toast.className = "toast" + (type ? ` ${type}` : "");
  void toast.offsetWidth;
  toast.classList.add("show");
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3000);
}

/* ============================================================
   FORM SUBMIT
   ============================================================ */
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const okUser = validateUsername();
  const okPass = validatePassword();
  if (!okUser || !okPass) return;

  btnSubmit.disabled = true;
  btnSubmit.classList.add("loading");

  try {
    /* Demo delay — ganti blok ini dengan fetch ke API Anda */
    await new Promise((resolve) => setTimeout(resolve, 1800));

    /*
    const res = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: inputUser.value.trim(),
        password: inputPass.value,
        remember: document.getElementById("remember").checked,
      }),
    });
    if (!res.ok) throw new Error("Username atau sandi salah.");
    const data = await res.json();
    window.location.href = data.redirectUrl ?? "/dashboard";
    */

    showToast("✓ Berhasil masuk! Mengalihkan…", "success");
    // setTimeout(() => window.location.href = "/dashboard", 1000);

  } catch (err) {
    showToast(err.message || "Terjadi kesalahan. Coba lagi.", "error");
  } finally {
    btnSubmit.disabled = false;
    btnSubmit.classList.remove("loading");
  }
});

/* ============================================================
   KEYBOARD — Enter submit
   ============================================================ */
[inputUser, inputPass].forEach((el) => {
  el.addEventListener("keydown", (e) => {
    if (e.key === "Enter") form.requestSubmit();
  });
});
