import { Plus, Activity } from 'lucide-react'

export default function Home() {
  return (
    <main className="page-content">
      <header className="page-header">
        <div>
          <span className="eyebrow">SEU HISTÓRICO, SEU RITMO</span>
          <h1>Track Everything</h1>
          <p>Acompanhe tudo o que faz parte da sua vida.</p>
        </div>
      </header>

      <section className="today-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">ACOMPANHAMENTO</span>
            <h2>Suas atividades</h2>
          </div>

          <span className="activity-count">0 atividades</span>
        </div>

        <div className="empty-state">
          <div className="empty-icon">
            <Activity size={30} />
          </div>

          <h3>Tudo começa com um registro</h3>

          <p>
            Crie sua primeira atividade e comece a acompanhar
            a frequência com que você faz o que gosta.
          </p>

          <div className="empty-action">
            <Plus size={19} />
            <span>Em breve: adicionar atividade</span>
          </div>
        </div>
      </section>

      <section className="today-summary">
        <div>
          <span className="eyebrow">HOJE</span>
          <h2>Seu dia em números</h2>
        </div>

        <div className="summary-card">
          <span>Atividades realizadas</span>
          <strong>0</strong>
          <small>Seus registros aparecerão aqui.</small>
        </div>
      </section>
    </main>
  )
}
