const preview = document.getElementById("preview");
const logo = document.getElementById("logo");

const controls = {
  background: {
    picker: document.getElementById("background-picker"),
    hex: document.getElementById("background-hex"),
    copy: document.getElementById("background-copy"),
  },
  logo: {
    picker: document.getElementById("logo-picker"),
    hex: document.getElementById("logo-hex"),
    copy: document.getElementById("logo-copy"),
  },
};

const normalizeHex = (value) => {
  const cleaned = value.trim().toUpperCase();
  return cleaned.startsWith("#") ? cleaned : `#${cleaned}`;
};

const applyBackground = (hex) => {
  const value = normalizeHex(hex);
  preview.style.backgroundColor = value;
  controls.background.hex.value = value;
};

const applyLogo = (hex) => {
  const value = normalizeHex(hex);
  logo.style.backgroundColor = value;
  controls.logo.hex.value = value;
};

const copyHex = async (key) => {
  const button = controls[key].copy;
  const value = controls[key].hex.value;

  try {
    await navigator.clipboard.writeText(value);
    button.textContent = "Copied";
    button.dataset.copied = "true";
    window.setTimeout(() => {
      button.textContent = "Copy";
      button.dataset.copied = "false";
    }, 1100);
  } catch {
    button.textContent = "Failed";
    window.setTimeout(() => {
      button.textContent = "Copy";
    }, 1100);
  }
};

controls.background.picker.addEventListener("input", (event) => {
  applyBackground(event.target.value);
});

controls.logo.picker.addEventListener("input", (event) => {
  applyLogo(event.target.value);
});

controls.background.hex.addEventListener("click", () => copyHex("background"));
controls.logo.hex.addEventListener("click", () => copyHex("logo"));
controls.background.copy.addEventListener("click", () => copyHex("background"));
controls.logo.copy.addEventListener("click", () => copyHex("logo"));

applyBackground(controls.background.picker.value);
applyLogo(controls.logo.picker.value);
