import { useState } from 'react'
import { Plus, Activity } from 'lucide-react'
import useActivities from '../hooks/useActivities'
import ActivityCard from '../components/ui/ActivityCard'
import ActivityForm from '../components/ui/ActivityForm'
import ActivityHistory from '../components/ui/ActivityHistory'

function getToday() {
  const today = new Date()
  const year = today.getFullYear()
  const month = String(today.getMonth() + 1).padStart(2, '0')
  const day = String(today.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

export default function Home() {
  const {
    activities,
    addActivity,
    updateActivity,
    deleteActivity,
    addRecord,
    updateRecord,
    deleteRecord,
    toggleTodayRecord,
  } = useActivities()

  const [showForm, setShowForm] = useState(false)
  const [editingActivity, setEditingActivity] = useState(null)
  const [historyActivity, setHistoryActivity] = useState(null)

  const today = getToday()

  const completedToday = activities.filter((activity) =>
    activity.records.some((record) => record.date === today)
  ).length

  function openNewActivity() {
    setEditingActivity(null)
    setShowForm(true)
  }

  function openEditActivity(activity) {
    setEditingActivity(activity)
    setShowForm(true)
  }

  function handleSave(activityData) {
    if (editingActivity) {
      updateActivity(editingActivity.id, activityData)
    } else {
      addActivity(activityData)
    }

    setShowForm(false)
    setEditingActivity(null)
  }

  function closeForm() {
    setShowForm(false)
    setEditingActivity(null)
  }

  function handleRegister(activityId) {
    addRecord(activityId)
  }

  return (
    <main className="page-content">
      <header className="page-header">
        <span className="eyebrow">SEU HISTÓRICO, SEU RITMO</span>
        <h1>Track Everything</h1>
        <p>Acompanhe tudo o que faz parte da sua vida.</p>
      </header>

      <section className="today-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">ACOMPANHAMENTO</span>
            <h2>Suas atividades</h2>
          </div>

          <span className="activity-count">
            {activities.length}{' '}
            {activities.length === 1 ? 'atividade' : 'atividades'}
          </span>
        </div>

        {activities.length > 0 ? (
          <div className="activity-list">
            {activities.map((activity) => {
              const alreadyRecordedToday = activity.records.some(
                (record) => record.date === today
              )

              return (
                <ActivityCard
                  key={activity.id}
                  activity={activity}
                  onEdit={openEditActivity}
                  onDelete={deleteActivity}
                  onRegister={toggleTodayRecord}
                  alreadyRecordedToday={alreadyRecordedToday}
                />
              )
            })}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-icon">
              <Activity size={30} />
            </div>

            <h3>Tudo começa com um registro</h3>

            <p>
              Crie sua primeira atividade e comece a acompanhar
              a frequência com que você faz o que gosta.
            </p>
          </div>
        )}

        <button
          type="button"
          className="add-activity-button"
          onClick={openNewActivity}
        >
          <Plus size={20} />
          Adicionar atividade
        </button>
      </section>

      <section className="today-summary">
        <div>
          <span className="eyebrow">HOJE</span>
          <h2>Seu dia em números</h2>
        </div>

        <div className="summary-card">
          <span>Atividades realizadas</span>
          <strong>{completedToday}</strong>
          <small>
            {completedToday === 0
              ? 'Que tal registrar sua primeira atividade de hoje?'
              : `${completedToday} ${
                  completedToday === 1
                    ? 'atividade concluída'
                    : 'atividades concluídas'
                } hoje.`}
          </small>
        </div>
      </section>

      {showForm && (
        <ActivityForm
          initialData={editingActivity}
          onSave={handleSave}
          onClose={closeForm}
        />
      )}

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

