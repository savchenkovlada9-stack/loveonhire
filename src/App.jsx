import { useState } from "react";
import { ArrowUpRight, Copy, Check, Link2 } from "lucide-react";
import packs from "./packs";
import "./App.css";

export default function App() {
  const [copied, setCopied] = useState(false);

  const id = window.location.pathname.split("/").filter(Boolean).pop();
  const pack = packs[id];

  const copyKey = async () => {
    await navigator.clipboard.writeText(pack.key);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!pack) {
    return <div className="not-found">Link not found.</div>;
  }

  return (
    <main className="page">
      <div className="card">
        <div className="badge">DOWNLOAD LINK</div>

        <div className="icon">
          <Link2 size={21} />
        </div>

        <h1>{pack.name || "Download link"}</h1>

        <p className="description">
          Your file is ready.
        </p>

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