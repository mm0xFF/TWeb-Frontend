interface EducationItem {
  emoji:        string
  degree:       string
  institution:  string
  period:       string
  statusText:   string
  statusColor:  string
  description:  string
}

const EDUCATION: EducationItem[] = [
  {
    emoji:       '🎓',
    degree:      'Доктор Хонорис Кауза',
    institution: 'Молдавский Институт Технологий (МИТ)',
    period:      '2042',
    statusText:  'Почётная учёная степень',
    statusColor: 'var(--accent)',
    description: 'Звание «Доктор Хонорис Кауза» присваивается как знак высочайшего академического признания за выдающийся вклад в науку и технологии.',
  },
  {
    emoji:       '💻',
    degree:      'Бакалавр — Информатика и Системы',
    institution: 'Молдавский Институт Технологий (МИТ)',
    period:      '2023 — 2027',
    statusText:  'В процессе обучения',
    statusColor: 'var(--accent2)',
    description: 'Группа СИ-243. Изучение веб-технологий, алгоритмов, архитектуры ЭВМ и низкоуровневого программирования.',
  },
]

export default function Education() {
  return (
    <section id="education" className="section-wrap">
      <div className="container">
        <p className="section-label">
          <i className="bi bi-mortarboard me-2" />03. образование
        </p>
        <h2 className="section-heading">Образование</h2>
        <div className="section-line" />

        <div className="row">
          <div className="col-lg-8">
            <div className="timeline">
              {EDUCATION.map(item => (
                <div key={item.degree} className="timeline-item">
                  <div className="edu-degree">{item.emoji} {item.degree}</div>
                  <div className="edu-institution">{item.institution}</div>
                  <div className="edu-year">
                    <i className="bi bi-calendar3 me-1" />
                    {item.period}&nbsp;·&nbsp;
                    <span style={{ color: item.statusColor }}>{item.statusText}</span>
                  </div>
                  <p className="edu-desc">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
