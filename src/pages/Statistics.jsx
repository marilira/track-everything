import { useState } from "react";
import {
  ChartNoAxesColumn,
  CalendarDays,
  Trophy,
  ChevronLeft,
  ChevronRight,
  History,
  X,
} from "lucide-react";
import useActivities from "../hooks/useActivities";
import ActivityHistory from "../components/ui/ActivityHistory";
import { activityIcons } from "../utils/activityOptions";

const weekdays = ["D", "S", "T", "Q", "Q", "S", "S"];

function formatDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function parseDate(dateString) {
  const [year, month, day] = dateString.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function formatMonth(date) {
  return date.toLocaleDateString("pt-BR", {
    month: "long",
    year: "numeric",
  });
}

function formatFullDate(dateString) {
  return parseDate(dateString).toLocaleDateString("pt-BR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function formatLastRecord(dateString) {
  if (!dateString) return "Nenhum registro";
  return parseDate(dateString).toLocaleDateString("pt-BR");
}

function getActivityIcon(activity) {
  const selectedIcon = activityIcons.find(
    (item) => item.name === activity.icon,
  );

  return selectedIcon?.icon ?? activityIcons[0].icon;
}

function getYearlyCalendar() {
  const today = new Date();
  const endDate = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate(),
  );

  const startDate = new Date(endDate);
  startDate.setDate(startDate.getDate() - 364);

  // Começa no domingo da semana inicial.
  startDate.setDate(startDate.getDate() - startDate.getDay());

  const days = [];
  const currentDate = new Date(startDate);

  while (currentDate <= endDate) {
    days.push(formatDate(currentDate));
    currentDate.setDate(currentDate.getDate() + 1);
  }

  const weeks = [];

  for (let index = 0; index < days.length; index += 7) {
    weeks.push(days.slice(index, index + 7));
  }

  return weeks;
}

export default function Statistics() {
  const { activities, updateRecord, deleteRecord } = useActivities();

  const [currentMonth, setCurrentMonth] = useState(() => {
    const today = new Date();
    return new Date(today.getFullYear(), today.getMonth(), 1);
  });

  const [selectedDate, setSelectedDate] = useState(null);
  const [historyActivity, setHistoryActivity] = useState(null);

  const allRecords = activities.flatMap((activity) =>
    activity.records.map((record) => ({
      ...record,
      activityId: activity.id,
      activityName: activity.name,
      activityColor: activity.color,
      activityIcon: activity.icon,
    })),
  );

  const activeDays = new Set(allRecords.map((record) => record.date));

  const mostFrequent = [...activities].sort(
    (a, b) => b.records.length - a.records.length,
  );

  const firstWeekday = new Date(
    currentMonth.getFullYear(),
    currentMonth.getMonth(),
    1,
  ).getDay();

  const daysInMonth = new Date(
    currentMonth.getFullYear(),
    currentMonth.getMonth() + 1,
    0,
  ).getDate();

  const today = formatDate(new Date());

  const calendarDays = [
    ...Array(firstWeekday).fill(null),
    ...Array.from({ length: daysInMonth }, (_, index) => index + 1),
  ];

  const yearlyCalendar = getYearlyCalendar();

  function changeMonth(amount) {
    setCurrentMonth(
      (current) =>
        new Date(current.getFullYear(), current.getMonth() + amount, 1),
    );
    setSelectedDate(null);
  }

  function getDayRecords(date) {
    return allRecords.filter((record) => record.date === date);
  }

  function getActivityRecordDates(activity) {
    return new Set(activity.records.map((record) => record.date));
  }

  function getMonthLabels() {
    const labels = [];
    let previousMonth = "";

    yearlyCalendar.forEach((week, index) => {
      const firstDay = week[0];
      if (!firstDay) return;

      const date = parseDate(firstDay);
      const month = date.toLocaleDateString("pt-BR", {
        month: "short",
      });

      if (index === 0) {
        previousMonth = month;
        labels.push({ index, month });
      } else if (month !== previousMonth) {
        labels.push({ index, month });
        previousMonth = month;
      }
    });

    return labels;
  }

  const monthLabels = getMonthLabels();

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

      {/* Calendário geral */}
      <section className="statistics-section">
        <div className="statistics-section-heading">
          <div>
            <span className="eyebrow">VISÃO GERAL</span>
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
                return <span key={`empty-${index}`} />;
              }

              const date = formatDate(
                new Date(
                  currentMonth.getFullYear(),
                  currentMonth.getMonth(),
                  day,
                ),
              );

              const records = getDayRecords(date);
              const isToday = date === today;
              const isSelected = date === selectedDate;

              return (
                <button
                  type="button"
                  key={day}
                  className={[
                    "calendar-day",
                    records.length > 0 ? "has-records" : "",
                    isToday ? "is-today" : "",
                    isSelected ? "is-selected" : "",
                  ].join(" ")}
                  onClick={() => setSelectedDate(date)}
                  aria-label={`${day} de ${formatMonth(currentMonth)}: ${records.length} atividades`}
                >
                  {day}
                  {records.length > 0 && (
                    <span className="calendar-day-indicator" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="calendar-legend">
            <span className="calendar-legend-dot" />
            Dias com atividades realizadas
          </div>

          {selectedDate && (
            <div className="selected-day">
              <div className="selected-day-header">
                <div>
                  <span className="eyebrow">DETALHES DO DIA</span>
                  <h3>{formatFullDate(selectedDate)}</h3>
                </div>

                <button
                  type="button"
                  className="icon-button cursor-pointer"
                  onClick={() => setSelectedDate(null)}
                  aria-label="Fechar detalhes do dia"
                >
                  <X size={19} />
                </button>
              </div>

              {getDayRecords(selectedDate).length > 0 ? (
                <div className="selected-day-list">
                  {getDayRecords(selectedDate).map((record) => {
                    const Icon = getActivityIcon({
                      icon: record.activityIcon,
                    });

                    return (
                      <div className="selected-day-item" key={record.id}>
                        <span
                          className="selected-day-icon"
                          style={{
                            color: record.activityColor,
                            backgroundColor: `${record.activityColor}18`,
                          }}
                        >
                          <Icon size={19} />
                        </span>

                        <strong>{record.activityName}</strong>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="selected-day-empty">
                  Nenhuma atividade registrada neste dia.
                </p>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Histórico individual estilo GitHub */}
      <section className="statistics-section">
        <div className="statistics-section-heading">
          <div>
            <span className="eyebrow">CONSISTÊNCIA</span>
            <h2>Histórico por atividade</h2>
            <p className="section-description">
              Acompanhe seus últimos 365 dias.
            </p>
          </div>
        </div>

        {activities.length > 0 ? (
          <div className="activity-heatmap-list">
            {activities.map((activity) => {
              const Icon = getActivityIcon(activity);
              const recordDates = getActivityRecordDates(activity);

              return (
                <article className="activity-heatmap-card" key={activity.id}>
                  <button
                    type="button"
                    className="activity-heatmap-heading cursor-pointer"
                    onClick={() => setHistoryActivity(activity)}
                  >
                    <span
                      className="activity-heatmap-icon"
                      style={{
                        color: activity.color,
                        backgroundColor: `${activity.color}18`,
                      }}
                    >
                      <Icon size={20} />
                    </span>

                    <span className="activity-heatmap-info">
                      <strong>{activity.name}</strong>
                      <small>
                        {activity.records.length}{" "}
                        {activity.records.length === 1
                          ? "registro"
                          : "registros"}
                      </small>
                    </span>

                    <History size={18} />
                  </button>

                  <div className="heatmap-scroll">
                    <div className="heatmap-months">
                      {monthLabels.map(({ index, month }) => (
                        <span
                          key={`${index}-${month}`}
                          style={{ gridColumn: index + 1 }}
                        >
                          {month}
                        </span>
                      ))}
                    </div>

                    <div className="heatmap-grid">
                      {yearlyCalendar.flatMap((week) =>
                        week.map((date) => {
                          const hasRecord = recordDates.has(date);

                          return (
                            <span
                              key={date}
                              className={[
                                "heatmap-day",
                                hasRecord ? "active" : "",
                              ].join(" ")}
                              style={
                                hasRecord
                                  ? {
                                      backgroundColor: activity.color,
                                    }
                                  : undefined
                              }
                              title={`${formatFullDate(date)}${hasRecord ? " — realizada" : ""}`}
                            />
                          );
                        }),
                      )}
                    </div>
                  </div>

                  <div className="heatmap-legend">
                    <span>Menos</span>
                    <span className="heatmap-legend-square" />
                    <span
                      className="heatmap-legend-square active"
                      style={{ backgroundColor: activity.color }}
                    />
                    <span>Mais</span>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="statistics-empty compact">
            <p>Cadastre uma atividade para começar seu histórico.</p>
          </div>
        )}
      </section>

      {/* Atividades mais frequentes */}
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
              const Icon = getActivityIcon(activity);

              const lastRecord = [...activity.records].sort((a, b) =>
                b.date.localeCompare(a.date),
              )[0];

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
                      {activity.records.length === 1 ? "registro" : "registros"}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="statistics-empty compact">
            <p>Você ainda não possui registros para comparar.</p>
          </div>
        )}
      </section>

      {historyActivity && (
        <ActivityHistory
          activity={
            activities.find((activity) => activity.id === historyActivity.id) ??
            historyActivity
          }
          onClose={() => setHistoryActivity(null)}
          onUpdateRecord={updateRecord}
          onDeleteRecord={deleteRecord}
        />
      )}
    </main>
  );
}
