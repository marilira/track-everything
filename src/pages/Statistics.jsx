import { useState } from 'react'
import {
  ChartNoAxesColumn,
  CalendarDays,
  Trophy,
  ChevronLeft,
  ChevronRight,
  History,
} from 'lucide-react'
import useActivities from '../hooks/useActivities'
import ActivityHistory from '../components/ui/ActivityHistory'
import { activityIcons } from '../utils/activityOptions'

const weekdays = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S']

function formatDate(date) {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
  ].join('-')
}

function formatMonth(date) {
  return date.toLocaleDateString('pt-BR', {
    month: 'long',
    year: 'numeric',
  })
}

function formatLastRecord(dateString) {
  if (!dateString) return 'Nenhum registro'

  const [year, month, day] = dateString.split('-')
  return `${day}/${month}/${year}`
}

export default function Statistics() {
  const {
    activities,
    updateRecord,
    deleteRecord,
  } = useActivities()

  const [currentMonth, setCurrentMonth] = useState(() => {
    const today = new Date()
    return new Date(today.getFullYear(), today.getMonth(), 1)
  })

  const [historyActivity, setHistoryActivity] = useState(null)

  const allRecords = activities.flatMap((activity) =>
    activity.records.map((record) => ({
      ...record,
      activityId: activity.id,
    }))
  )

  const activeDays = new Set(
    allRecords.map((record) => record.date)
  )

  const mostFrequent = [...activities]
    .filter((activity) => activity.records.length > 0)
    .sort((a, b) => b.records.length - a.records.length)

  const firstWeekday = new Date(
    currentMonth.getFullYear(),
    currentMonth.getMonth(),
    1
  ).getDay()

  const daysInMonth = new Date(
    currentMonth.getFullYear(),
    currentMonth.getMonth() + 1,
    0
  ).getDate()

  const today = formatDate(new Date())

  const calendarDays = [
    ...Array(firstWeekday).fill(null),
    ...Array.from({ length: daysInMonth }, (_, index) => index + 1),
  ]

  function changeMonth(amount) {
    setCurrentMonth((current) =>
      new Date(
        current.getFullYear(),
        current.getMonth() + amount,
        1
      )
    )
  }

  function getDayRecords(day) {
    const date = formatDate(
      new Date(
        currentMonth.getFullYear(),
        currentMonth.getMonth(),
        day
      )
    )

    return allRecords.filter((record) => record.date === date)
  }

  return (
    <main className="page-content">
      <header className="page-header">
        <span className="eyebrow">VISÃO GERAL</span>
        <h1>Estatísticas</h1>
        <p>Descubra a frequência com que você faz cada coisa.</p>
      </header>

      <section className="statistics-grid">
        <article className="stat-card">
          <div className="stat-icon">
            <ChartNoAxesColumn size={20} />
          </div>
          <span>Atividades</span>
          <strong>{activities.length}</strong>
        </article>

        <article className="stat-card">
          <div className="stat-icon">
            <CalendarDays size={20} />
          </div>
          <span>Registros</span>
          <strong>{allRecords.length}</strong>
        </article>

        <article className="stat-card">
          <div className="stat-icon">
            <Trophy size={20} />
          </div>
          <span>Dias ativos</span>
          <strong>{activeDays.size}</strong>
        </article>
      </section>

      <section className="statistics-section">
        <div className="statistics-section-heading">
          <div>
            <span className="eyebrow">CONSISTÊNCIA</span>
            <h2>Calendário de atividades</h2>
          </div>
        </div>

        <div className="calendar-card">
          <div className="calendar-header">
            <h3>{formatMonth(currentMonth)}</h3>

            <div className="calendar-navigation">
              <button
                type="button"
                className="icon-button cursor-pointer"
                onClick={() => changeMonth(-1)}
                aria-label="Mês anterior"
              >
                <ChevronLeft size={20} />
              </button>

              <button
                type="button"
                className="icon-button cursor-pointer"
                onClick={() => changeMonth(1)}
                aria-label="Próximo mês"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          <div className="calendar-grid">
            {weekdays.map((day, index) => (
              <span className="calendar-weekday" key={index}>
                {day}
              </span>
            ))}

            {calendarDays.map((day, index) => {
              if (!day) {
                return <span key={`empty-${index}`} />
              }

              const records = getDayRecords(day)
              const date = formatDate(
                new Date(
                  currentMonth.getFullYear(),
                  currentMonth.getMonth(),
                  day
                )
              )

              const isToday = date === today

              return (
                <div
                  key={day}
                  className={[
                    'calendar-day',
                    records.length > 0 ? 'has-records' : '',
                    isToday ? 'is-today' : '',
                  ].join(' ')}
                  title={
                    records.length > 0
                      ? `${records.length} ${
                          records.length === 1 ? 'registro' : 'registros'
                        }`
                      : 'Nenhum registro'
                  }
                >
                  {day}
                  {records.length > 0 && (
                    <span className="calendar-day-indicator" />
                  )}
                </div>
              )
            })}
          </div>

          <div className="calendar-legend">
            <span className="calendar-legend-dot" />
            Dias com atividades realizadas
          </div>
        </div>
      </section>

      <section className="statistics-section">
        <div className="statistics-section-heading">
          <div>
            <span className="eyebrow">SEU RITMO</span>
            <h2>Atividades mais frequentes</h2>
          </div>
        </div>

        {mostFrequent.length > 0 ? (
          <div className="frequency-list">
            {mostFrequent.map((activity) => {
              const selectedIcon = activityIcons.find(
                (item) => item.name === activity.icon
              )

              const Icon = selectedIcon?.icon ?? activityIcons[0].icon

              const lastRecord = [...activity.records].sort(
                (a, b) => b.date.localeCompare(a.date)
              )[0]

              return (
                <button
                  type="button"
                  className="frequency-card cursor-pointer"
                  key={activity.id}
                  onClick={() => setHistoryActivity(activity)}
                >
                  <div
                    className="activity-card-icon"
                    style={{
                      color: activity.color,
                      backgroundColor: `${activity.color}18`,
                    }}
                  >
                    <Icon size={21} />
                  </div>

                  <div className="frequency-info">
                    <strong>{activity.name}</strong>
                    <span>
                      Última realização: {formatLastRecord(lastRecord?.date)}
                    </span>
                  </div>

                  <div className="frequency-count">
                    <strong>{activity.records.length}</strong>
                    <span>
                      {activity.records.length === 1
                        ? 'registro'
                        : 'registros'}
                    </span>
                  </div>
                </button>
              )
            })}
          </div>
        ) : (
          <div className="statistics-empty compact">
            <p>Você ainda não possui registros para comparar.</p>
          </div>
        )}
      </section>

      <section className="statistics-section">
        <div className="statistics-section-heading">
          <div>
            <span className="eyebrow">CONSULTA</span>
            <h2>Histórico de atividades</h2>
          </div>
        </div>

        {activities.length > 0 ? (
          <div className="statistics-history-list">
            {activities.map((activity) => (
              <button
                type="button"
                className="statistics-history-item cursor-pointer"
                key={activity.id}
                onClick={() => setHistoryActivity(activity)}
              >
                <span>{activity.name}</span>
                <History size={18} />
              </button>
            ))}
          </div>
        ) : (
          <div className="statistics-empty compact">
            <p>Cadastre uma atividade para começar seu histórico.</p>
          </div>
        )}
      </section>

      {historyActivity && (
        <ActivityHistory
          activity={
            activities.find(
              (activity) => activity.id === historyActivity.id
            ) ?? historyActivity
          }
          onClose={() => setHistoryActivity(null)}
          onUpdateRecord={updateRecord}
          onDeleteRecord={deleteRecord}
        />
      )}
    </main>
  )
}

