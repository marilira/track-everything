import { useEffect, useState } from 'react'

const STORAGE_KEY = 'track-everything-activities'

function loadActivities() {
  try {
    const savedActivities = localStorage.getItem(STORAGE_KEY)

    return savedActivities ? JSON.parse(savedActivities) : []
  } catch {
    return []
  }
}

export default function useActivities() {
  const [activities, setActivities] = useState(loadActivities)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(activities))
  }, [activities])

  function addActivity(activityData) {
    const newActivity = {
      id: crypto.randomUUID(),
      name: activityData.name.trim(),
      icon: activityData.icon,
      color: activityData.color,
      createdAt: new Date().toISOString(),
      records: [],
    }

    setActivities((current) => [...current, newActivity])
  }

  function updateActivity(id, activityData) {
    setActivities((current) =>
      current.map((activity) =>
        activity.id === id
          ? {
              ...activity,
              name: activityData.name.trim(),
              icon: activityData.icon,
              color: activityData.color,
            }
          : activity
      )
    )
  }

  function deleteActivity(id) {
    setActivities((current) =>
      current.filter((activity) => activity.id !== id)
    )
  }

  return {
    activities,
    addActivity,
    updateActivity,
    deleteActivity,
  }
}
