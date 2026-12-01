import React, { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../../lib/store";
import { useI18n } from "../../lib/useI18n";
import { pick } from "../../data/catalog";
import { formatDateTime, formatTimeRange } from "../../lib/dates";
import { getOrderRange } from "../../lib/availability";
import Icon from "../../components/Icon";
import { Avatar, Badge, Button, EmptyState, StatusBadge } from "../../components/ui";

const EVENT_LABELS = {
  created: "Solicitud creada",
  approved: "Orden aprobada",
  rejected: "Orden rechazada",
  in_progress: "Retiro registrado",
  returned: "Devolución registrada",
  cancelled: "Reserva cancelada",
  no_pickup: "Cerrada por no retirado",
  late: "Retraso registrado",
  edited: "Carrito editado",
};

export default function AdminDashboard() {
  const { state, currentUser } = useStore();
  const { t, lang } = useI18n();
  const navigate = useNavigate();

  const pending = state.orders.filter((order) => order.status === "pending");
  const active = state.orders.filter((order) => ["approved", "in_progress"].includes(order.status));
  const maintenanceUnits = state.resources.reduce(
    (count, resource) => count + resource.units.filter((unit) => unit.status === "maintenance").length,
    0
  );
  const incidents = state.users.reduce((count, user) => count + user.incidents.length, 0);

  const upcoming = useMemo(() => {
    const now = Date.now();
    return state.orders
      .filter((order) => ["approved", "in_progress"].includes(order.status))
      .map((order) => ({ order, range: getOrderRange(order) }))
      .filter(({ range }) => range && range.end.getTime() >= now)
      .sort((a, b) => a.range.start - b.range.start)
      .slice(0, 5);
  }, [state.orders]);

  const activity = useMemo(() => {
    const events = [];
    for (const order of state.orders) {
      for (const event of order.history) {
        events.push({ order, event });
      }
    }
    return events
      .sort((a, b) => new Date(b.event.at) - new Date(a.event.at))
      .slice(0, 7);
  }, [state.orders]);

  const stats = [
    { label: "Pendientes", value: pending.length, icon: "clock", tone: "warning", to: "/admin/solicitudes" },
    { label: "Reservas activas", value: active.length, icon: "calendarCheck", tone: "success", to: "/admin/solicitudes" },
    { label: "En mantenimiento", value: maintenanceUnits, icon: "settings", tone: "info", to: "/admin/inventario" },
    { label: "Incidentes", value: incidents, icon: "alert", tone: "danger", to: "/admin/usuarios" },
  ];

  function userName(order) {
    return state.users.find((user) => user.id === order.userId)?.name || "—";
  }

  return (
    <div className="admin-page">
      <div className="admin-page-heading">
        <div>
          <p className="eyebrow">{t("Panel administrativo")}</p>
          <h1>{t("Hola, {name}", { name: currentUser?.name || "Bodega COCOA" })}</h1>
          <p className="section-subtitle">{t("Resumen operativo de la bodega para hoy.")}</p>
        </div>
        <Badge tone="neutral" icon="info">{t("Datos de demostración")}</Badge>
      </div>

      <div className="stat-grid">
        {stats.map((stat) => (
          <button type="button" className={`stat-card stat-${stat.tone}`} key={stat.label} onClick={() => navigate(stat.to)}>
            <span className="stat-icon"><Icon name={stat.icon} size={21} /></span>
            <div>
              <span>{t(stat.label)}</span>
              <strong>{stat.value}</strong>
            </div>
            <Icon name="arrowUpRight" size={17} className="stat-arrow" />
          </button>
        ))}
      </div>

      <div className="dashboard-grid">
        <section className="admin-card dashboard-pending">
          <div className="admin-card-head">
            <div>
              <h2>{t("Solicitudes por revisar")}</h2>
              <p>{t("Revisa, edita y decide sobre las órdenes completas.")}</p>
            </div>
            <Button variant="ghost" size="sm" onClick={() => navigate("/admin/solicitudes")}>{t("Ver todas")}</Button>
          </div>
          {pending.length ? (
            <div className="pending-list">
              {pending.slice(0, 4).map((order) => {
                const requester = state.users.find((user) => user.id === order.userId);
                return (
                  <button type="button" className="pending-row" key={order.id} onClick={() => navigate(`/admin/solicitudes/${order.id}`)}>
                    <Avatar name={requester?.name || ""} size="sm" />
                    <div className="pending-row-main">
                      <strong>{requester?.name}</strong>
                      <span className="mono">{order.id} · {formatTimeRange(order.fromDate, order.fromTime, order.toDate, order.toTime, lang)}</span>
                      <span className="pending-items">{order.items.map((item) => pick(item.name, lang)).join(" · ")}</span>
                    </div>
                    <StatusBadge status={order.status} />
                    <Icon name="chevronRight" size={18} />
                  </button>
                );
              })}
            </div>
          ) : (
            <EmptyState icon="checkCircle" title={t("No hay solicitudes pendientes.")} />
          )}
        </section>

        <section className="admin-card">
          <div className="admin-card-head">
            <div>
              <h2>{t("Próximos retiros")}</h2>
              <p>{t("Reservas aprobadas o en curso.")}</p>
            </div>
          </div>
          {upcoming.length ? (
            <div className="upcoming-list">
              {upcoming.map(({ order, range }) => (
                <button type="button" className="upcoming-row" key={order.id} onClick={() => navigate(`/admin/solicitudes/${order.id}`)}>
                  <span className="upcoming-date">
                    <strong>{order.fromTime}</strong>
                    <span>{order.fromDate.slice(5).replace("-", "/")}</span>
                  </span>
                  <div>
                    <strong>{userName(order)}</strong>
                    <span>{order.items.map((item) => pick(item.name, lang)).join(" · ")}</span>
                  </div>
                  <StatusBadge status={order.status} />
                </button>
              ))}
            </div>
          ) : (
            <EmptyState icon="calendar" title={t("No hay retiros próximos.")} />
          )}
        </section>

        <section className="admin-card dashboard-activity">
          <div className="admin-card-head">
            <div>
              <h2>{t("Actividad reciente")}</h2>
              <p>{t("Últimos cambios en las órdenes.")}</p>
            </div>
          </div>
          {activity.length ? (
            <ul className="activity-list">
              {activity.map(({ order, event }, index) => (
                <li key={`${order.id}-${event.at}-${index}`}>
                  <span className={`activity-dot activity-${event.event}`} />
                  <div>
                    <strong>{t(EVENT_LABELS[event.event] || event.event)}</strong>
                    <span>{order.id} · {event.by} · {formatDateTime(event.at, lang)}</span>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState icon="info" title={t("Sin actividad reciente.")} />
          )}
        </section>
      </div>
    </div>
  );
}
