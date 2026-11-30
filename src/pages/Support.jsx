import { Heart, QrCode, PlayCircle, Coffee } from 'lucide-react'

export default function Support() {
  return (
    <main className="page-content">
      <header className="page-header">
        <span className="eyebrow">APOIE O PROJETO</span>
        <h1>Gostou do app?</h1>
        <p>
          Seu apoio ajuda a manter o Track Everything
          e incentiva o desenvolvimento de novas funcionalidades.
        </p>
      </header>

      <div className="support-banner">
        <div className="support-heart">
          <Heart size={30} />
        </div>

        <h2>Feito com dedicação para acompanhar sua vida.</h2>

        <p>
          Se o aplicativo está sendo útil para você,
          considere apoiar seu desenvolvedor.
        </p>
      </div>

      <section className="support-options">
        <h2>Como você pode ajudar</h2>

        <article className="support-card">
          <div className="support-card-icon pix-icon">
            <QrCode size={23} />
          </div>

          <div>
            <h3>Apoiar com Pix</h3>
            <p>
              Contribua com qualquer valor, diretamente
              para o desenvolvedor.
            </p>
            <span className="coming-soon">Em breve</span>
          </div>
        </article>

        <article className="support-card">
          <div className="support-card-icon ad-icon">
            <PlayCircle size={23} />
          </div>

          <div>
            <h3>Assistir a um anúncio</h3>
            <p>
              Assista a um anúncio recompensado e ajude
              a financiar o projeto.
            </p>
            <span className="coming-soon">Em breve</span>
          </div>
        </article>
      </section>

      <div className="support-footer">
        <Coffee size={17} />
        <span>Obrigado por fazer parte do projeto!</span>
      </div>
    </main>
  )
}
