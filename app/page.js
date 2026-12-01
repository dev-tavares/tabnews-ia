"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import kuromi from "../public/kuromi.png";
import "./page.css";

export default function Home() {
  const [revealed, setRevealed] = useState(false);
  const title = useRef(null);

  useEffect(() => {
    if (revealed) title.current.focus({ preventScroll: true });
  }, [revealed]);

  return (
    <main>
      <article className="letter" data-revealed={revealed}>
        {revealed && (
          <div className="charms" aria-hidden="true">
            <span>☾</span><span>✧</span><span>♡</span><span>✧</span>
          </div>
        )}
        <div className="message" aria-hidden={!revealed}>
          <div className="portrait">
            <span aria-hidden="true">✧</span>
            <Image src={kuromi} alt="Kuromi abraçando um coração rosa" sizes="(max-width: 500px) 50vw, 230px" preload />
            <span aria-hidden="true">♡</span>
          </div>
          <h1 ref={title} tabIndex={-1}>Gaby e Dan</h1>
          <p className="dedication">Meu lugar favorito é ao seu lado.</p>
          <p aria-hidden="true">( ˶ᵔ ᵕ ᵔ˶ ) ♡ (˶ᵔ ᵕ ᵔ˶ )</p>
        </div>
        {revealed && <span className="postage" aria-hidden="true">♡</span>}
        <div className="wall">
          {!revealed && (
            <button type="button" onClick={() => setRevealed(true)}>
              <span aria-hidden="true">♡</span> revelar segredo
            </button>
          )}
        </div>
        {revealed && (
          <div className="confetti" aria-hidden="true">
            {["♡", "✧", "✿", "♡", "✧", "♡", "✿", "✧"].map((symbol, index) => (
              <span key={index} style={{
                left: `${8 + index * 12}%`,
                animationDelay: `${index % 3 * 160}ms`,
                "--drift": index % 2 ? "14px" : "-14px",
              }}>{symbol}</span>
            ))}
          </div>
        )}
      </article>
    </main>
  );
}
