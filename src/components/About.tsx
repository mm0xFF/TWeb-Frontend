interface InfoItem {
  icon:  string
  label: string
  value: string
}

const INFO_ITEMS: InfoItem[] = [
  { icon: 'bi-person-badge', label: 'Имя',                value: 'Максим Максимчук'                      },
  { icon: 'bi-building',     label: 'Университет',        value: 'МИТ — Молдавский Институт Технологий'  },
  { icon: 'bi-collection',   label: 'Группа',             value: 'СИ-243'                                },
  { icon: 'bi-envelope-fill',label: 'Электронная почта',  value: 'maxim.maximciuc@isa.utm.md'            },
  { icon: 'bi-github',       label: 'GitHub',             value: 'mm0xFF'                                },
]

export default function About() {
  return (
    <section id="about" className="section-wrap">
      <div className="container">
        <p className="section-label">
          <i className="bi bi-person-lines-fill me-2" />01. о себе
        </p>
        <h2 className="section-heading">О себе</h2>
        <div className="section-line" />

        <div className="row g-4">
          {/* Текст */}
          <div className="col-lg-7">
            <div className="about-card">
              <p>
                Привет! Меня зовут{' '}
                <strong style={{ color: '#fff' }}>Максим Максимчук</strong>.
                Я студент Молдавского Института Технологий (МИТ), группа СИ-243.
                Моя страсть — всё, что работает близко к «железу»: реверс-инжиниринг,
                написание кода на ассемблере и глубокое понимание того, как программы
                работают на уровне машинных инструкций.
              </p>
              <br />
              <p>
                Я убеждён, что понимание низкоуровневых механизмов — это фундамент
                для любого серьёзного разработчика. Постоянно изучаю новые инструменты
                анализа и исследования бинарных файлов.
              </p>
            </div>
          </div>

          {/* Инфо */}
          <div className="col-lg-5">
            <div className="about-card">
              {INFO_ITEMS.map(item => (
                <div key={item.label} className="info-row">
                  <i className={`bi ${item.icon}`} />
                  <div>
                    <div className="info-label">{item.label}</div>
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
