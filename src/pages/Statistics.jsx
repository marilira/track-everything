import { ChartNoAxesColumn, CalendarDays, Trophy } from 'lucide-react'

const statistics = [
  {
    label: 'Atividades',
    value: '0',
    icon: ChartNoAxesColumn,
  },
  {
    label: 'Registros',
    value: '0',
    icon: CalendarDays,
  },
  {
    label: 'Dias ativos',
    value: '0',
    icon: Trophy,
  },
]

export default function Statistics() {
  return (
    <main className="page-content">
      <header className="page-header">
        <span className="eyebrow">VISÃO GERAL</span>
        <h1>Estatísticas</h1>
        <p>Descubra a frequência com que você faz cada coisa.</p>
      </header>

      <section className="statistics-grid">
        {statistics.map(({ label, value, icon: Icon }) => (
          <article className="stat-card" key={label}>
            <div className="stat-icon">
              <Icon size={20} />
            </div>
            <span>{label}</span>
            <strong>{value}</strong>
          </article>
        ))}
      </section>

      <section className="statistics-section">
        <h2>Frequência ao longo do tempo</h2>

        <div className="statistics-empty">
          <CalendarDays size={28} />
          <h3>Seu histórico será construído aqui</h3>
          <p>
            Conforme você registrar suas atividades,
            poderá visualizar sua frequência e evolução.
          </p>
        </div>
      </section>

      <section className="statistics-section">
        <h2>Atividades mais frequentes</h2>

        <div className="statistics-empty compact">
          <p>Você ainda não possui registros para comparar.</p>
        </div>
      </section>
    </main>
  )
}
