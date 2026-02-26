"use client";

import { useEffect, useState } from "react";

const clampHex = (hex: string) => {
  const cleaned = hex.trim().toUpperCase();
  return cleaned.startsWith("#") ? cleaned : `#${cleaned}`;
};

const expandShortHex = (hex: string) => {
  if (!/^#[0-9A-F]{3}$/.test(hex)) return hex;
  return `#${hex[1]}${hex[1]}${hex[2]}${hex[2]}${hex[3]}${hex[3]}`;
};

const parseHex = (value: string) => {
  const normalized = clampHex(value);
  if (/^#[0-9A-F]{6}$/.test(normalized)) return normalized;
  if (/^#[0-9A-F]{3}$/.test(normalized)) return expandShortHex(normalized);
  return null;
};

type CopyTarget = "background" | "logo" | null;

export default function Home() {
  const [background, setBackground] = useState("#F5F6F8");
  const [logoColor, setLogoColor] = useState("#101014");
  const [copied, setCopied] = useState<CopyTarget>(null);
  const logoPath = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/logo.svg`;

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(null), 1200);
    return () => clearTimeout(timer);
  }, [copied]);

  const copyHex = async (target: Exclude<CopyTarget, null>, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(target);
    } catch {
      setCopied(null);
    }
  };

  return (
    <main className="min-h-screen px-6 py-12 sm:px-10">
      <section className="mx-auto flex w-full max-w-5xl flex-col gap-8 rounded-3xl border border-black/10 bg-white/80 p-6 shadow-[0_20px_65px_-30px_rgba(0,0,0,0.35)] backdrop-blur sm:p-10">
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-black/50">Logo Color Picker</p>
          <h1 className="text-3xl font-semibold leading-tight text-black sm:text-4xl">Tune logo and background colors</h1>
          <p className="max-w-2xl text-sm text-black/60 sm:text-base">
            Pick two colors, preview instantly, and copy exact HEX values with one click.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          <div
            className="relative flex min-h-[300px] items-center justify-center overflow-hidden rounded-2xl border border-black/10 p-8 sm:min-h-[380px]"
            style={{ backgroundColor: background }}
          >
            <div
              aria-label="Logo preview"
              className="h-[110px] w-full max-w-[420px] sm:h-[150px]"
              style={{
                backgroundColor: logoColor,
                maskImage: `url('${logoPath}')`,
                WebkitMaskImage: `url('${logoPath}')`,
                maskPosition: "center",
                WebkitMaskPosition: "center",
                maskRepeat: "no-repeat",
                WebkitMaskRepeat: "no-repeat",
                maskSize: "contain",
                WebkitMaskSize: "contain",
              }}
            />
          </div>

          <div className="space-y-4 rounded-2xl border border-black/10 bg-white p-5 sm:p-6">
            <ColorControl
              label="Background"
              value={background}
              copied={copied === "background"}
              onChange={setBackground}
              onCopy={() => copyHex("background", background)}
            />
            <ColorControl
              label="Logo"
              value={logoColor}
              copied={copied === "logo"}
              onChange={setLogoColor}
              onCopy={() => copyHex("logo", logoColor)}
            />
          </div>
        </div>
      </section>
    </main>
  );
}

function ColorControl({
  label,
  value,
  copied,
  onChange,
  onCopy,
}: {
  label: string;
  value: string;
  copied: boolean;
  onChange: (color: string) => void;
  onCopy: () => void;
}) {
  const [hexInput, setHexInput] = useState(value);
  const parsedHex = parseHex(hexInput);
  const isValid = parsedHex !== null;

  useEffect(() => {
    setHexInput(value);
  }, [value]);

  const onHexInput = (nextValue: string) => {
    const next = nextValue.toUpperCase();
    setHexInput(next);
    const parsed = parseHex(next);
    if (parsed) onChange(parsed);
  };

  return (
    <div className="space-y-2 rounded-xl border border-black/10 p-4">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-black">{label}</p>
        <input
          aria-label={`${label} color`}
          type="color"
          value={value}
          onChange={(event) => {
            const parsed = parseHex(event.target.value);
            if (parsed) {
              onChange(parsed);
              setHexInput(parsed);
            }
          }}
          className="h-10 w-14 cursor-pointer rounded-md border border-black/15 bg-transparent p-0.5"
        />
      </div>
      <div className="flex items-center gap-2">
        <input
          value={hexInput}
          onChange={(event) => onHexInput(event.target.value)}
          onBlur={() => setHexInput(parsedHex ?? value)}
          autoComplete="off"
          spellCheck={false}
          inputMode="text"
          className={`h-10 w-full rounded-md border px-3 font-mono text-sm uppercase tracking-wide outline-none ${
            isValid
              ? "border-black/15 bg-black/[0.02] text-black/80"
              : "border-red-300 bg-red-50 text-red-700"
          }`}
        />
        <button
          type="button"
          onClick={onCopy}
          className="h-10 rounded-md border border-black/15 px-3 text-sm font-medium text-black transition hover:bg-black/5"
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
    </div>
  );
}
