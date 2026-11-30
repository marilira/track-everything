import { useState } from 'react'
import { X, Check } from 'lucide-react'
import { activityIcons, activityColors } from '../../utils/activityOptions'

export default function ActivityForm({ initialData, onSave, onClose }) {
  const [name, setName] = useState(initialData?.name ?? '')
  const [icon, setIcon] = useState(initialData?.icon ?? 'activity')
  const [color, setColor] = useState(initialData?.color ?? activityColors[0])

  function handleSubmit(event) {
    event.preventDefault()

    if (!name.trim()) return

    onSave({ name, icon, color })
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <section
        className="activity-modal"
        onClick={(event) => event.stopPropagation()}
      >
        <header className="modal-header">
          <div>
            <span className="eyebrow">
              {initialData ? 'PERSONALIZAR' : 'NOVA ATIVIDADE'}
            </span>
            <h2>{initialData ? 'Editar atividade' : 'O que você quer acompanhar?'}</h2>
          </div>

          <button
            type="button"
            className="icon-button"
            onClick={onClose}
            aria-label="Fechar"
          >
            <X size={21} />
          </button>
        </header>

        <form onSubmit={handleSubmit}>
          <label className="form-label" htmlFor="activity-name">
            Nome da atividade
          </label>

          <input
            id="activity-name"
            className="form-input"
            type="text"
            placeholder="Ex.: Ler livros, Natação..."
            value={name}
            onChange={(event) => setName(event.target.value)}
            maxLength={40}
            autoFocus
            required
          />

          <div className="form-field">
            <span className="form-label">Escolha um ícone</span>

            <div className="icon-picker">
              {activityIcons.map(({ name: iconName, icon: Icon }) => (
                <button
                  key={iconName}
                  type="button"
                  className={`icon-option ${icon === iconName ? 'selected' : ''}`}
                  style={{
                    '--activity-color': color,
                  }}
                  onClick={() => setIcon(iconName)}
                  aria-label={`Selecionar ícone ${iconName}`}
                  aria-pressed={icon === iconName}
                >
                  <Icon size={22} />
                </button>
              ))}
            </div>
          </div>

          <div className="form-field">
            <span className="form-label">Cor da atividade</span>

            <div className="color-picker">
              {activityColors.map((colorOption) => (
                <button
                  key={colorOption}
                  type="button"
                  className={`color-option ${color === colorOption ? 'selected' : ''}`}
                  style={{ backgroundColor: colorOption }}
                  onClick={() => setColor(colorOption)}
                  aria-label={`Selecionar cor ${colorOption}`}
                  aria-pressed={color === colorOption}
                />
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="primary-button"
            disabled={!name.trim()}
          >
            <Check size={19} />
            {initialData ? 'Salvar alterações' : 'Criar atividade'}
          </button>
        </form>
      </section>
    </div>
  )
}
