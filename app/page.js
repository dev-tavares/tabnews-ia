import Image from "next/image";
import kuromi from "../public/kuromi.png";
import "./page.css";

export default function Home() {
  return (
    <main>
      <article className="letter">
        <div className="portrait">
          <span aria-hidden="true">✧</span>
          <Image src={kuromi} alt="Kuromi abraçando um coração rosa" sizes="(max-width: 500px) 50vw, 230px" preload />
          <span aria-hidden="true">♡</span>
        </div>
        <h1>Gaby e Dan <em>4ever</em></h1>
        <p aria-hidden="true">( ˶ᵔ ᵕ ᵔ˶ ) ♡ (˶ᵔ ᵕ ᵔ˶ )</p>
      </article>
    </main>
  );
}
