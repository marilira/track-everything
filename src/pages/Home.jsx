import { useState } from 'react'
import { Plus, Activity } from 'lucide-react'
import useActivities from '../hooks/useActivities'
import ActivityCard from '../components/ui/ActivityCard'
import ActivityForm from '../components/ui/ActivityForm'

export default function Home() {
  const {
    activities,
    addActivity,
    updateActivity,
    deleteActivity,
  } = useActivities()

  const [showForm, setShowForm] = useState(false)
  const [editingActivity, setEditingActivity] = useState(null)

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
            {activities.map((activity) => (
              <ActivityCard
                key={activity.id}
                activity={activity}
                onEdit={openEditActivity}
                onDelete={deleteActivity}
              />
            ))}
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
          <strong>0</strong>
          <small>Seus registros aparecerão aqui.</small>
        </div>
      </section>

      {showForm && (
        <ActivityForm
          initialData={editingActivity}
          onSave={handleSave}
          onClose={closeForm}
        />
      )}
    </main>
  )
}

