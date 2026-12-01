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
        <div className="message" aria-hidden={!revealed}>
          <div className="portrait">
            <span aria-hidden="true">✧</span>
            <Image src={kuromi} alt="Kuromi abraçando um coração rosa" sizes="(max-width: 500px) 50vw, 230px" preload />
            <span aria-hidden="true">♡</span>
          </div>
          <h1 ref={title} tabIndex={-1}>Gaby e Dan <em>4ever</em></h1>
          <p aria-hidden="true">( ˶ᵔ ᵕ ᵔ˶ ) ♡ (˶ᵔ ᵕ ᵔ˶ )</p>
        </div>
        <div className="wall">
          {!revealed && (
            <button type="button" onClick={() => setRevealed(true)}>
              <span aria-hidden="true">♡</span> revelar segredo
            </button>
          )}
        </div>
      </article>
    </main>
  );
}
