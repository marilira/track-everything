import { useState } from 'react'
import { CalendarDays, Pencil, Trash2, X } from 'lucide-react'

function formatDate(dateString) {
  const [year, month, day] = dateString.split('-')

  return `${day}/${month}/${year}`
}

export default function ActivityHistory({
  activity,
  onClose,
  onUpdateRecord,
  onDeleteRecord,
}) {
  const [editingRecord, setEditingRecord] = useState(null)
  const [selectedDate, setSelectedDate] = useState('')

  const sortedRecords = [...activity.records].sort(
    (a, b) => b.date.localeCompare(a.date)
  )

  function startEditing(record) {
    setEditingRecord(record.id)
    setSelectedDate(record.date)
  }

  function saveDate(recordId) {
    const updated = onUpdateRecord(
      activity.id,
      recordId,
      selectedDate
    )

    if (!updated) {
      window.alert(
        'Já existe um registro dessa atividade nessa data. Escolha outra data.'
      )
      return
    }

    setEditingRecord(null)
    setSelectedDate('')
  }

  function handleDelete(recordId) {
    const confirmed = window.confirm(
      'Deseja excluir este registro? Esta ação não poderá ser desfeita.'
    )

    if (confirmed) {
      onDeleteRecord(activity.id, recordId)
    }
  }

  return (
    <div className="history-overlay" onClick={onClose}>
      <section
        className="history-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="history-title"
        onClick={(event) => event.stopPropagation()}
      >
        <header className="history-header">
          <div>
            <span className="eyebrow">ACOMPANHAMENTO</span>
            <h2 id="history-title">Histórico</h2>
            <p>{activity.name}</p>
          </div>

          <button
            type="button"
            className="icon-button"
            onClick={onClose}
            aria-label="Fechar histórico"
          >
            <X size={21} />
          </button>
        </header>

        <div className="history-content">
          {sortedRecords.length > 0 ? (
            <div className="history-list">
              {sortedRecords.map((record) => (
                <article className="history-record" key={record.id}>
                  <div className="history-record-icon">
                    <CalendarDays size={19} />
                  </div>

                  <div className="history-record-info">
                    {editingRecord === record.id ? (
                      <div className="history-edit">
                        <input
                          type="date"
                          value={selectedDate}
                          onChange={(event) =>
                            setSelectedDate(event.target.value)
                          }
                        />

                        <div className="history-edit-actions">
                          <button
                            type="button"
                            onClick={() => saveDate(record.id)}
                            disabled={!selectedDate}
                          >
                            Salvar
                          </button>

                          <button
                            type="button"
                            onClick={() => setEditingRecord(null)}
                          >
                            Cancelar
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <strong>{formatDate(record.date)}</strong>
                        <span>Atividade realizada</span>
                      </>
                    )}
                  </div>

                  {editingRecord !== record.id && (
                    <div className="history-record-actions">
                      <button
                        type="button"
                        className="icon-button"
                        onClick={() => startEditing(record)}
                        aria-label="Editar data"
                      >
                        <Pencil size={17} />
                      </button>

                      <button
                        type="button"
                        className="icon-button delete-action"
                        onClick={() => handleDelete(record.id)}
                        aria-label="Excluir registro"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  )}
                </article>
              ))}
            </div>
          ) : (
            <div className="history-empty">
              <CalendarDays size={30} />
              <h3>Nenhum registro ainda</h3>
              <p>Quando você realizar essa atividade, as datas aparecerão aqui.</p>
            </div>
          )}
        </div>

        <footer className="history-footer">
          <span>
            {activity.records.length}{' '}
            {activity.records.length === 1 ? 'realização' : 'realizações'}
          </span>

          <button type="button" onClick={onClose}>
            Fechar
          </button>
        </footer>
      </section>
    </div>
  )
}
