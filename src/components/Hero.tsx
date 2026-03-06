const scrollTo = (selector: string) => {
  const el = document.querySelector(selector)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function Hero() {
  return (
    <section id="hero" className="hero-section">
      <div className="hero-grid" />
      <div className="hero-glow" />

      <div className="container position-relative">
        <div className="row align-items-center g-5">

          {/* Аватар */}
          <div className="col-lg-6 order-lg-2 text-center">
            <div className="avatar-wrap d-inline-block">
              <div className="avatar-ring">
                <i className="bi bi-person-fill avatar-icon" />
              </div>
              <div className="status-dot" />
            </div>
            <div className="mt-3">
              <span
                className="badge rounded-pill px-3 py-2"
                style={{
                  background:  'rgba(0,200,255,0.1)',
                  border:      '1px solid rgba(0,200,255,0.25)',
                  color:       '#00c8ff',
                  fontFamily:  "'JetBrains Mono', monospace",
                  fontSize:    '.75rem',
                }}
              >
                <i className="bi bi-mortarboard-fill me-1" />
                СИ-243 · МИТ
              </span>
            </div>
          </div>

          {/* Текст */}
          <div className="col-lg-6 order-lg-1">
            <p className="hero-tag">
              <i className="bi bi-terminal me-2" />
              портфолио.инициализация()
            </p>

            <h1 className="hero-name">
              Максим<br />
              <span className="hero-name-accent">Максимчук</span>
            </h1>

            <p className="hero-subtitle">
              Реверс-инженер и низкоуровневый разработчик
            </p>

            <p className="hero-desc">
              Студент Молдавского Института Технологий. Специализируюсь на
              низкоуровневом программировании, реверс-инжиниринге и анализе
              бинарных файлов. Пишу код ближе к железу, чем к облакам.
            </p>

            <div className="d-flex flex-wrap gap-3 mt-4">
              <a
                href="#contact"
                className="btn-accent"
                onClick={(e) => { e.preventDefault(); scrollTo('#contact') }}
              >
                <i className="bi bi-send-fill" /> Связаться
              </a>
              <a
                href="#skills"
                className="btn-outline"
                onClick={(e) => { e.preventDefault(); scrollTo('#skills') }}
              >
                <i className="bi bi-code-slash" /> Мои навыки
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
