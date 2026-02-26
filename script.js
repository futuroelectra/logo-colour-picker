const preview = document.getElementById("preview");
const logo = document.getElementById("logo");

const controls = {
  bg: {
    swatch: document.getElementById("bg-color"),
    hex: document.getElementById("bg-hex"),
  },
  logo: {
    swatch: document.getElementById("logo-color"),
    hex: document.getElementById("logo-hex"),
  },
};

const committed = {
  bg: controls.bg.swatch.value,
  logo: controls.logo.swatch.value,
};

const isValidHex = (value) => /^#?[0-9a-fA-F]{6}$/.test(value.trim());
const normalizeHex = (value) => {
  const trimmed = value.trim();
  return trimmed.startsWith("#") ? trimmed : `#${trimmed}`;
};

const applyColor = (key, hex) => {
  committed[key] = hex;
  controls[key].swatch.value = hex;
  controls[key].hex.value = hex;
  controls[key].hex.removeAttribute("data-invalid");

  if (key === "bg") preview.style.backgroundColor = hex;
  if (key === "logo") logo.style.backgroundColor = hex;
};

const bindControl = (key) => {
  const { swatch, hex } = controls[key];

  swatch.addEventListener("input", (event) => {
    applyColor(key, event.target.value);
  });

  hex.addEventListener("input", () => {
    if (isValidHex(hex.value)) {
      hex.removeAttribute("data-invalid");
    } else {
      hex.setAttribute("data-invalid", "true");
    }
  });

  hex.addEventListener("blur", () => {
    if (isValidHex(hex.value)) {
      applyColor(key, normalizeHex(hex.value));
      return;
    }

    hex.removeAttribute("data-invalid");
    hex.value = committed[key];
  });

  hex.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      hex.blur();
    }
  });
};

bindControl("bg");
bindControl("logo");
applyColor("bg", committed.bg);
applyColor("logo", committed.logo);
