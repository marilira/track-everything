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

function getToday() {
    const today = new Date()
    const year = today.getFullYear()
    const month = String(today.getMonth() + 1).padStart(2, '0')
    const day = String(today.getDate()).padStart(2, '0')

    return `${year}-${month}-${day}`
}

export default function useActivities() {
    const [activities, setActivities] = useState(loadActivities)


    function toggleTodayRecord(activityId) {
        const today = new Date().toLocaleDateString('en-CA')

        setActivities((current) =>
            current.map((activity) => {
                if (activity.id !== activityId) return activity

                const alreadyRecorded = activity.records.some(
                    (record) => record.date === today
                )

                if (alreadyRecorded) {
                    return {
                        ...activity,
                        records: activity.records.filter(
                            (record) => record.date !== today
                        ),
                    }
                }

                return {
                    ...activity,
                    records: [
                        ...activity.records,
                        {
                            id: crypto.randomUUID(),
                            date: today,
                            createdAt: new Date().toISOString(),
                        },
                    ],
                }
            })
        )
    }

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

    function addRecord(activityId) {
        const activity = activities.find(
            (item) => item.id === activityId
        )

        if (!activity) return false

        const today = getToday()

        const alreadyRecorded = activity.records.some(
            (record) => record.date === today
        )

        if (alreadyRecorded) return false

        const newRecord = {
            id: crypto.randomUUID(),
            date: today,
            createdAt: new Date().toISOString(),
        }

        setActivities((current) =>
            current.map((item) =>
                item.id === activityId
                    ? {
                        ...item,
                        records: [...item.records, newRecord],
                    }
                    : item
            )
        )

        return true
    }

    function updateRecord(activityId, recordId, newDate) {
        if (!newDate) return false

        const activity = activities.find(
            (item) => item.id === activityId
        )

        if (!activity) return false

        const recordExists = activity.records.some(
            (record) => record.id === recordId
        )

        if (!recordExists) return false

        const duplicate = activity.records.some(
            (record) =>
                record.id !== recordId && record.date === newDate
        )

        if (duplicate) return false

        setActivities((current) =>
            current.map((item) =>
                item.id === activityId
                    ? {
                        ...item,
                        records: item.records.map((record) =>
                            record.id === recordId
                                ? { ...record, date: newDate }
                                : record
                        ),
                    }
                    : item
            )
        )

        return true
    }

    function deleteRecord(activityId, recordId) {
        setActivities((current) =>
            current.map((item) =>
                item.id === activityId
                    ? {
                        ...item,
                        records: item.records.filter(
                            (record) => record.id !== recordId
                        ),
                    }
                    : item
            )
        )
    }

    return {
        activities,
        addActivity,
        updateActivity,
        deleteActivity,
        addRecord,
        updateRecord,
        deleteRecord,
        toggleTodayRecord,
    }
}
