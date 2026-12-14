import Celebration from "./celebration";
import "@fontsource-variable/inter";
import "./page.css";

async function getPublishedCount() {
  try {
    const response = await fetch(
      "https://www.tabnews.com.br/api/v1/contents?per_page=1&strategy=new",
      { cache: "no-store", signal: AbortSignal.timeout(5000) },
    );
    const count = response.headers.get("x-pagination-total-rows");
    if (response.ok && count && /^\d+$/.test(count)) {
      return Number(count).toLocaleString("pt-BR");
    }
  } catch (error) {
    console.error("Falha ao consultar o TabNews", error);
  }
  return null;
}

export default async function Home() {
  const count = await getPublishedCount();

  return (
    <main>
      <Celebration />
      <div className="illustration" aria-hidden="true">
        <div className="cone" />
        <div className="terminal">
          <div className="helmet" />
          <div className="prompt" />
        </div>
        <div className="cone" />
      </div>
      <h1>Em Construção</h1>
      <p>
        Estamos neste exato momento reconstruindo o TabNews, um lugar na internet
        para quem trabalha com tecnologia e precisa consumir conteúdos com valor concreto
      </p>
      <div className="total">
        {count === null ? (
          "Total de conteúdos indisponível no momento"
        ) : (
          <><strong>{count}</strong> conteúdos publicados no TabNews</>
        )}
      </div>
      <a href="https://www.tabnews.com.br/">
        Acessar o TabNews <span aria-hidden="true">↗</span>
      </a>
    </main>
  );
}
