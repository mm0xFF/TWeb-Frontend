interface Skill {
  emoji:       string
  name:        string
  description: string
  level:       string
}

const SKILLS: Skill[] = [
  {
    emoji:       '⚙️',
    name:        'C++',
    description: 'Системное программирование, управление памятью, написание эффективного низкоуровневого кода. Работа с указателями и сырой памятью.',
    level:       'Продвинутый',
  },
  {
    emoji:       '🔍',
    name:        'Реверс-инжиниринг',
    description: 'Анализ скомпилированных программ, декомпиляция, изучение алгоритмов без исходного кода. Инструменты: IDA Pro, Ghidra.',
    level:       'Продвинутый',
  },
  {
    emoji:       '📟',
    name:        'Ассемблер x86/x64',
    description: 'Чтение и написание ассемблерного кода. Понимание стека вызовов, ABI, соглашений о вызовах и работы с регистрами процессора.',
    level:       'Средний+',
  },
  {
    emoji:       '🛡️',
    name:        'Анализ уязвимостей',
    description: 'Поиск и исследование уязвимостей в бинарных файлах: переполнение буфера, ROP-цепочки. Отладчики: GDB, x64dbg, WinDbg.',
    level:       'В изучении',
  },
]

export default function Skills() {
  return (
    <section id="skills" className="section-wrap bg-section2">
      <div className="container">
        <p className="section-label">
          <i className="bi bi-cpu me-2" />02. навыки
        </p>
        <h2 className="section-heading">Навыки</h2>
        <div className="section-line" />

        <div className="row g-4">
          {SKILLS.map(skill => (
            <div key={skill.name} className="col-sm-6 col-xl-3">
              <div className="skill-card">
                <span className="skill-emoji">{skill.emoji}</span>
                <div className="skill-name">{skill.name}</div>
                <div className="skill-desc">{skill.description}</div>
                <span className="skill-level">{skill.level}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
