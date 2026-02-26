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

const expandShortHex = (hex) => {
  if (!/^#[0-9A-F]{3}$/.test(hex)) return hex;
  return `#${hex[1]}${hex[1]}${hex[2]}${hex[2]}${hex[3]}${hex[3]}`;
};

const parseHex = (value) => {
  const normalized = normalizeHex(value);
  if (/^#[0-9A-F]{6}$/.test(normalized)) return normalized;
  if (/^#[0-9A-F]{3}$/.test(normalized)) return expandShortHex(normalized);
  return null;
};

const applyBackground = (hex) => {
  const value = parseHex(hex);
  if (!value) return;
  preview.style.backgroundColor = value;
  controls.background.picker.value = value;
  controls.background.hex.value = value;
  controls.background.hex.removeAttribute("aria-invalid");
};

const applyLogo = (hex) => {
  const value = parseHex(hex);
  if (!value) return;
  logo.style.backgroundColor = value;
  controls.logo.picker.value = value;
  controls.logo.hex.value = value;
  controls.logo.hex.removeAttribute("aria-invalid");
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

const bindHexInput = (key, applyFn) => {
  const input = controls[key].hex;
  const picker = controls[key].picker;

  input.addEventListener("input", (event) => {
    const next = event.target.value.toUpperCase();
    event.target.value = next;
    const parsed = parseHex(next);

    if (parsed) {
      event.target.removeAttribute("aria-invalid");
      return;
    }

    event.target.setAttribute("aria-invalid", "true");
  });

  input.addEventListener("blur", (event) => {
    const parsed = parseHex(event.target.value);
    if (parsed) {
      applyFn(parsed);
      return;
    }

    event.target.removeAttribute("aria-invalid");
    event.target.value = picker.value.toUpperCase();
  });

  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      event.target.blur();
    }
  });
};

bindHexInput("background", applyBackground);
bindHexInput("logo", applyLogo);
controls.background.copy.addEventListener("click", () => copyHex("background"));
controls.logo.copy.addEventListener("click", () => copyHex("logo"));

applyBackground(controls.background.picker.value);
applyLogo(controls.logo.picker.value);
