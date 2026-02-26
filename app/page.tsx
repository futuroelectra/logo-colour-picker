"use client";

import { useEffect, useState } from "react";

const isValidHex = (value: string) => /^#?[0-9a-fA-F]{6}$/.test(value.trim());
const normalizeHex = (value: string) => {
  const trimmed = value.trim();
  return trimmed.startsWith("#") ? trimmed : `#${trimmed}`;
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
    <main className="min-h-screen px-5 py-10 sm:px-10 sm:py-14">
      <section className="mx-auto flex w-full max-w-6xl flex-col gap-10 rounded-3xl border border-black/10 bg-white/80 p-7 shadow-[0_20px_65px_-30px_rgba(0,0,0,0.35)] backdrop-blur sm:p-12">
        <div className="space-y-3">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-black/50">IDU logo colour picker</p>
          <h1 className="text-3xl font-semibold leading-tight text-black sm:text-5xl">Tune logo and background colors</h1>
          <p className="max-w-2xl text-sm text-black/60 sm:text-base">
            Pick two colors, preview instantly, and copy exact HEX values with one click.
          </p>
        </div>

        <div className="grid gap-7 lg:grid-cols-[1.35fr_1fr]">
          <div
            className="relative flex min-h-[390px] items-center justify-center overflow-hidden rounded-2xl border border-black/10 p-10 sm:min-h-[470px]"
            style={{ backgroundColor: background }}
          >
            <div
              aria-label="Logo preview"
              className="h-[160px] w-full max-w-[560px] sm:h-[220px]"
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

          <div className="space-y-5 rounded-2xl border border-black/10 bg-white p-6 sm:p-7">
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
  const isValid = isValidHex(hexInput);

  useEffect(() => {
    setHexInput(value);
  }, [value]);

  const onHexInput = (nextValue: string) => {
    setHexInput(nextValue);
  };

  return (
    <div className="space-y-3 rounded-xl border border-black/10 p-5">
      <div className="flex items-center justify-between">
        <p className="text-base font-medium text-black">{label}</p>
        <input
          aria-label={`${label} color`}
          type="color"
          value={value}
          onChange={(event) => {
            onChange(event.target.value);
            setHexInput(event.target.value);
          }}
          className="h-12 w-16 cursor-pointer rounded-md border border-black/15 bg-transparent p-0.5"
        />
      </div>
      <div className="flex items-center gap-3">
        <input
          value={hexInput}
          onChange={(event) => onHexInput(event.target.value)}
          onBlur={(event) => {
            if (isValidHex(event.target.value)) {
              const normalized = normalizeHex(event.target.value);
              onChange(normalized);
              setHexInput(normalized);
              return;
            }
            setHexInput(value);
          }}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              (event.target as HTMLInputElement).blur();
            }
          }}
          autoComplete="off"
          spellCheck={false}
          inputMode="text"
          className={`h-12 w-full rounded-md border px-3 font-mono text-base uppercase tracking-wide outline-none ${
            isValid
              ? "border-black/15 bg-black/[0.02] text-black/80"
              : "border-red-300 bg-red-50 text-red-700"
          }`}
        />
        <button
          type="button"
          onClick={onCopy}
          className="h-12 rounded-md border border-black/15 px-4 text-base font-medium text-black transition hover:bg-black/5"
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
    </div>
  );
}
