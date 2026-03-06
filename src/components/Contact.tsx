interface ContactItem {
  icon:  string
  label: string
  value: string
  href:  string
}

const CONTACTS: ContactItem[] = [
  {
    icon:  'bi-envelope-fill',
    label: 'Электронная почта',
    value: 'maxim.maximciuc@isa.utm.md',
    href:  'mailto:maxim.maximciuc@isa.utm.md',
  },
  {
    icon:  'bi-github',
    label: 'GitHub',
    value: 'github.com/mm0xFF',
    href:  'https://github.com/mm0xFF',
  },
]

export default function Contact() {
  return (
    <section id="contact" className="section-wrap">
      <div className="container">
        <p className="section-label">
          <i className="bi bi-chat-dots me-2" />04. контакты
        </p>
        <h2 className="section-heading">Контакты</h2>
        <div className="section-line" />

        <div className="row g-4">
          <div className="col-lg-5">
            <p className="contact-intro">
              Хочешь обсудить проект, задать вопрос или просто поговорить о
              реверс-инжиниринге? Пиши — всегда рад.
            </p>
          </div>

          <div className="col-lg-5 offset-lg-1">
            {CONTACTS.map(item => (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith('http') ? '_blank' : undefined}
                rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="contact-link"
              >
                <i className={`bi ${item.icon}`} />
                <div>
                  <div className="contact-label">{item.label}</div>
                  <div className="contact-value">{item.value}</div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
