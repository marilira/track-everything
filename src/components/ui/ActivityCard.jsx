import { useState } from 'react'
import {
  MoreVertical,
  Pencil,
  Trash2,
  Check,
} from 'lucide-react'
import { activityIcons } from '../../utils/activityOptions'

export default function ActivityCard({
  activity,
  onEdit,
  onDelete,
  onRegister,
  alreadyRecordedToday,
}) {
  const [menuOpen, setMenuOpen] = useState(false)

  const selectedIcon = activityIcons.find(
    (item) => item.name === activity.icon
  )

  const Icon = selectedIcon?.icon ?? activityIcons[0].icon

  function handleDelete() {
    const confirmed = window.confirm(
      `Tem certeza que deseja excluir "${activity.name}"? Esta ação não poderá ser desfeita.`
    )

    if (confirmed) {
      onDelete(activity.id)
    }

    setMenuOpen(false)
  }

  return (
    <article className="activity-card">
      <div className="activity-card-main">
        <div
          className="activity-card-icon"
          style={{
            color: activity.color,
            backgroundColor: `${activity.color}18`,
          }}
        >
          <Icon size={23} />
        </div>

        <div className="activity-card-info">
          <h3>{activity.name}</h3>

          <span>
            {activity.records.length}{' '}
            {activity.records.length === 1 ? 'registro' : 'registros'}
          </span>
        </div>

        <div className="activity-card-actions">
          <button
            type="button"
            className="icon-button"
            onClick={() => setMenuOpen((current) => !current)}
            aria-label={`Opções de ${activity.name}`}
            aria-expanded={menuOpen}
          >
            <MoreVertical size={20} />
          </button>

          {menuOpen && (
            <>
              <button
                type="button"
                className="menu-backdrop"
                onClick={() => setMenuOpen(false)}
                aria-label="Fechar menu"
              />

              <div className="activity-menu">
                <button
                  type="button"
                  onClick={() => {
                    onEdit(activity)
                    setMenuOpen(false)
                  }}
                >
                  <Pencil size={16} />
                  Editar
                </button>

                <button
                  type="button"
                  className="delete-action"
                  onClick={handleDelete}
                >
                  <Trash2 size={16} />
                  Excluir
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      <button
        type="button"
        className={`activity-checkbox ${alreadyRecordedToday ? 'checked' : ''}`}
        onClick={() => onRegister(activity.id)}
        role="checkbox"
        aria-checked={alreadyRecordedToday}
        aria-label={
          alreadyRecordedToday
            ? `Desmarcar ${activity.name} como realizada hoje`
            : `Marcar ${activity.name} como realizada hoje`
        }
      >
        <span className="activity-checkbox-indicator">
          {alreadyRecordedToday && <Check size={15} />}
        </span>

        <span>
          {alreadyRecordedToday ? 'Realizada hoje' : 'Marcar como realizada'}
        </span>
      </button>
    </article>
  )
}
