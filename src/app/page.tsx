import { siteConfig } from "@/config/site";
import { title, subtitle } from "@/components/primitives";
import { GithubIcon } from "@/components/icons";

export default function Home() {
  return (
    <section className="flex flex-col items-center justify-center gap-4 py-8 md:py-10 bg-linear-to-br from-black to-gray-600 h-screen">
      <div className="inline-block max-w-xl text-center justify-center text-white">
        <span className={title()}>Gestão&nbsp;</span>
        <span className={title({ color: "blue" })}>inteligente&nbsp;</span>
        <br />
        <span className={title()}>
          de chamados para equipes modernas.
        </span>
        <div className={subtitle({ class: "mt-4" })}>
          Controle, agilidade e transparência na gestão de chamados.
        </div>
      </div>

      <div className="flex gap-3">
        <a
          className="button button--primary button--md rounded-full"
          href="/login"
          rel="noopener noreferrer"
        >
          Entrar
        </a>
        <a
          className="button button--tertiary button--md rounded-full"
          href={siteConfig.links.github}
          rel="noopener noreferrer"
          target="_blank"
        >
          <GithubIcon size={20} />
          GitHub
        </a>
      </div>
    </section>
  );
}
