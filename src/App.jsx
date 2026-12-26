import { useState, useRef } from "react";
import { ArrowUpRight, Copy, Check, Link2 } from "lucide-react";
import packs from "./packs";
import "./App.css";

const snowflakes = Array.from({ length: 65 }, (_, i) => ({
  id: i,
  left: `${(i * 37.7) % 100}%`,
  delay: `${(i * 0.83) % 18}s`,
  duration: `${9 + (i % 10) * 2}s`,
  size: `${10 + (i % 5) * 4}px`,
  opacity: 0.35 + (i % 6) * 0.1,
  drift: `${(i % 3 - 1) * 45}px`,
}));

export default function App() {
  const [copied, setCopied] = useState(false);
  const cardRef = useRef(null);

  const id = window.location.pathname.split("/").filter(Boolean).pop();
  const pack = packs[id];

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();

    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    const rotateY = (x - 0.5) * 12;
    const rotateX = (0.5 - y) * 12;

    cardRef.current.style.transform =
      `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;

    cardRef.current.style.transform =
      "perspective(1000px) rotateX(0deg) rotateY(0deg)";
  };

  const copyKey = async () => {
    try {
      await navigator.clipboard.writeText(pack.key);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  if (!pack) {
    return <div className="not-found">Link not found.</div>;
  }

  return (
    <main className="page">
      <div className="snow">
        {snowflakes.map((flake) => (
          <span
            key={flake.id}
            className="snowflake"
            style={{
              left: flake.left,
              animationDelay: flake.delay,
              animationDuration: flake.duration,
              fontSize: flake.size,
              opacity: flake.opacity,
              "--drift": flake.drift,
            }}
          >
            ❄
          </span>
        ))}
      </div>

      <div
        className="card"
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <div className="snow-cap">
          <span className="snow-pile snow-pile-one" />
          <span className="snow-pile snow-pile-two" />
          <span className="snow-pile snow-pile-three" />
        </div>

        <div className="icon">
          <Link2 size={22} />
        </div>

        <h1>{pack.name || "Download link"}</h1>

        <a
          className="mega-button"
          href={pack.mega}
          target="_blank"
          rel="noreferrer"
        >
          Open MEGA
          <ArrowUpRight size={18} />
        </a>

        {pack.key && (
          <div className="key-section">
            <div className="divider" />

            <div className="key-header">
              <span>Decryption key</span>

              <button onClick={copyKey}>
                {copied ? <Check size={15} /> : <Copy size={15} />}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>

            <div className="key-box">{pack.key}</div>
          </div>
        )}
      </div>
    </main>
  );
}