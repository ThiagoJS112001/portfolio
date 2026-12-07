export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-bg-primary pt-28 pb-14 sm:pt-32 lg:pt-40 lg:pb-24">
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-0 h-96 w-96 rounded-full bg-primary/10 blur-[140px]" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-6 md:grid-cols-[1.25fr_1fr] lg:gap-20 lg:px-8">
        <div>
          <p className="mb-5 text-base font-medium text-text-primary sm:text-xl">
            Desenvolvedor <span className="text-primary">Oracle APEX</span>
          </p>
          <h1 className="mb-5 font-display text-7xl leading-[0.92] tracking-tight sm:text-8xl lg:text-[6.5rem]">
            Thiago<br /><span className="italic text-primary">Schneider.</span>
          </h1>
          <p className="max-w-md text-base leading-relaxed text-text-secondary sm:text-lg">
            Desde 2022, desenvolvo aplicações Oracle APEX para gestão de processos, indicadores e relatórios.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a href="#kaizen" className="btn btn-primary">
              Ver projetos <span aria-hidden="true">↓</span>
            </a>
            <a href="#contact" className="btn btn-secondary">Contato</a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[15rem] md:max-w-[21rem]">
          <div aria-hidden="true" className="absolute inset-0 translate-x-2 translate-y-2 rounded-3xl border border-primary" />
          <div className="relative aspect-[6/5] overflow-hidden rounded-3xl border border-border bg-bg-tertiary md:aspect-[4/5]">
            <img
              src="/images/profile.jpg.jpeg"
              alt="Thiago Schneider"
              width={740}
              height={1600}
              fetchPriority="high"
              decoding="async"
              className="h-full w-full scale-[1.18] object-cover object-[50%_45%]"
            />
          </div>
        </div>
      </div>
      <a href="#projects" aria-label="Ir para a seção de projetos" className="absolute bottom-4 left-1/2 hidden h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full text-text-secondary hover:text-primary md:flex">
        <svg aria-hidden="true" className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7-7-7m7 7V3" />
        </svg>
      </a>
    </section>
  )
}
