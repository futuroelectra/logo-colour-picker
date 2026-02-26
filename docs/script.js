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

const isValidHex = (value) => /^#?[0-9a-fA-F]{6}$/.test(value.trim());
const normalizeHex = (value) => {
  const trimmed = value.trim();
  return trimmed.startsWith("#") ? trimmed : `#${trimmed}`;
};

const committed = {
  background: controls.background.picker.value,
  logo: controls.logo.picker.value,
};

const applyColor = (key, hex) => {
  committed[key] = hex;
  controls[key].picker.value = hex;
  controls[key].hex.value = hex;
  controls[key].hex.removeAttribute("aria-invalid");

  if (key === "background") preview.style.backgroundColor = hex;
  if (key === "logo") logo.style.backgroundColor = hex;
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
  applyColor("background", event.target.value);
});

controls.logo.picker.addEventListener("input", (event) => {
  applyColor("logo", event.target.value);
});

const bindHexInput = (key) => {
  const input = controls[key].hex;

  input.addEventListener("input", (event) => {
    if (isValidHex(event.target.value)) {
      event.target.removeAttribute("aria-invalid");
      return;
    }

    event.target.setAttribute("aria-invalid", "true");
  });

  input.addEventListener("blur", (event) => {
    if (isValidHex(event.target.value)) {
      applyColor(key, normalizeHex(event.target.value));
      return;
    }

    event.target.removeAttribute("aria-invalid");
    event.target.value = committed[key];
  });

  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      event.target.blur();
    }
  });
};

bindHexInput("background");
bindHexInput("logo");
controls.background.copy.addEventListener("click", () => copyHex("background"));
controls.logo.copy.addEventListener("click", () => copyHex("logo"));

applyColor("background", committed.background);
applyColor("logo", committed.logo);
