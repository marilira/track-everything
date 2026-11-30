import { useState } from 'react'
import {
  Heart,
  QrCode,
  PlayCircle,
  Coffee,
  Copy,
  Check,
} from 'lucide-react'

const PIX_KEY = '3df5fcd0-5d54-4652-a96f-a0afad1c6d95'

export default function Support() {
  const [copied, setCopied] = useState(false)
  const [copyError, setCopyError] = useState(false)

  async function handleCopyPix() {
    try {
      await navigator.clipboard.writeText(PIX_KEY)
      setCopied(true)
      setCopyError(false)

      window.setTimeout(() => {
        setCopied(false)
      }, 2500)
    } catch {
      setCopyError(true)
      setCopied(false)
    }
  }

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

          <div className="min-w-0 flex-1">
            <h3>Apoiar com Pix</h3>
            <p>
              Contribua com qualquer valor, diretamente
              para o desenvolvedor.
            </p>

            <div className="mt-4 rounded-xl border border-(--color-border) bg-(--color-background) p-3">
              <span className="text-xs font-medium text-(--color-muted)">
                CHAVE PIX ALEATÓRIA
              </span>

              <p className="mt-2 break-all font-mono text-sm leading-relaxed text-(--color-text)">
                {PIX_KEY}
              </p>

              <button
                type="button"
                onClick={handleCopyPix}
                className="mt-3 flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-(--color-primary) px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                {copied ? (
                  <>
                    <Check size={17} />
                    Chave copiada!
                  </>
                ) : (
                  <>
                    <Copy size={17} />
                    Copiar chave Pix
                  </>
                )}
              </button>

              {copyError && (
                <p className="mt-2 text-xs text-red-600" role="alert">
                  Não foi possível copiar automaticamente. Selecione e copie a chave acima.
                </p>
              )}
            </div>

            <p className="mt-3 text-xs text-[var(--color-muted)]">
              A contribuição é voluntária e você escolhe o valor.
              Confira o nome do destinatário no seu banco antes de confirmar.
            </p>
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
