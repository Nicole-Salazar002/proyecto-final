import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../lib/store";
import { useI18n } from "../lib/useI18n";
import { getResource, pick } from "../data/catalog";
import { formatDateTime, formatTimeRange } from "../lib/dates";
import { getOrderRange } from "../lib/availability";
import Icon from "../components/Icon";
import {
  Button,
  ConfirmDialog,
  EmptyState,
  ResourceImage,
  StatusBadge,
  Tabs,
  useToast,
} from "../components/ui";

const FILTERS = [
  { value: "all", label: "Todas" },
  { value: "pending", label: "Pendientes" },
  { value: "active", label: "Activas" },
  { value: "history", label: "Historial" },
];

function matchesFilter(order, filter) {
  if (filter === "all") return true;
  if (filter === "pending") return order.status === "pending";
  if (filter === "active") return ["approved", "in_progress"].includes(order.status);
  return ["returned", "rejected", "cancelled"].includes(order.status);
}

export function canCancelOrder(order) {
  if (!["pending", "approved"].includes(order.status)) return false;
  const range = getOrderRange(order);
  if (!range) return false;
  return range.start.getTime() - Date.now() >= 60 * 60 * 1000;
}

export default function MyReservations() {
  const { state, currentUser, cancelOrder } = useStore();
  const { t, lang } = useI18n();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [filter, setFilter] = useState("all");
  const [cancelTarget, setCancelTarget] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const orders = useMemo(() => {
    return state.orders
      .filter((order) => order.userId === currentUser?.id)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [state.orders, currentUser?.id]);

  const filtered = orders.filter((order) => matchesFilter(order, filter));
  const counts = {
    all: orders.length,
    pending: orders.filter((order) => order.status === "pending").length,
    active: orders.filter((order) => ["approved", "in_progress"].includes(order.status)).length,
    history: orders.filter((order) => ["returned", "rejected", "cancelled"].includes(order.status)).length,
  };

  function handleCancel() {
    if (!cancelTarget) return;
    const result = cancelOrder(cancelTarget.id);
    setCancelTarget(null);
    if (!result.ok) {
      if (result.error === "too-late") toast(t("Ya no puedes cancelar: faltan menos de 60 minutos para el retiro."), "error");
      else toast(t("La cancelación ya no está disponible para esta reserva."), "error");
      return;
    }
    toast(t("Reserva cancelada. Los ítems quedaron libres."));
  }

  return (
    <div className="page page-reservations">
      <div className="page-heading">
        <div>
          <p className="eyebrow">{t("Mis reservas")}</p>
          <h1>{t("Mis reservas")}</h1>
          <p className="section-subtitle">{t("Consulta el estado de tus solicitudes y cancela si aún estás a tiempo.")}</p>
        </div>
        <Button icon="plus" onClick={() => navigate("/reservar")}>{t("Nueva solicitud")}</Button>
      </div>

      <Tabs
        items={FILTERS.map((item) => ({ ...item, label: t(item.label), count: counts[item.value] }))}
        value={filter}
        onChange={setFilter}
        className="reservation-tabs"
      />

      {filtered.length ? (
        <div className="reservation-list">
          {filtered.map((order) => {
            const cancellable = canCancelOrder(order);
            return (
              <article className="reservation-card" key={order.id}>
                <div className="reservation-card-head">
                  <div className="reservation-code">
                    <span>{t("Orden")}</span>
                    <strong className="mono">{order.id}</strong>
                  </div>
                  <StatusBadge status={order.status} />
                </div>
                <div className="reservation-card-body">
                  <div className="reservation-thumbs">
                    {order.items.slice(0, 3).map((item) => (
                      <ResourceImage key={item.id} resource={getResource(item.resourceId)} className="reservation-thumb" />
                    ))}
                    {order.items.length > 3 ? <span className="reservation-more">+{order.items.length - 3}</span> : null}
                  </div>
                  <div className="reservation-info">
                    <div className="reservation-range">
                      <Icon name="calendar" size={17} />
                      <strong>{formatTimeRange(order.fromDate, order.fromTime, order.toDate, order.toTime, lang)}</strong>
                    </div>
                    <p className="reservation-item-names">
                      {order.items.map((item) => pick(item.name, lang)).join(" · ")}
                    </p>
                    <span className="reservation-created">
                      {t("Enviada")} {formatDateTime(order.createdAt, lang)}
                    </span>
                  </div>
                </div>
                <div className="reservation-card-foot">
                  <div className="reservation-actions">
                    {cancellable ? (
                      <Button variant="ghost" size="sm" onClick={() => setCancelTarget(order)}>{t("Cancelar reserva")}</Button>
                    ) : null}
                    <Button variant="secondary" size="sm" iconRight="arrowRight" onClick={() => navigate(`/mis-reservas/${order.id}`)}>
                      {t("Ver detalle")}
                    </Button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <EmptyState
          icon="clipboard"
          title={orders.length ? t("No hay reservas en este filtro.") : t("Todavía no tienes reservas")}
          text={orders.length ? t("Cambia el filtro para ver otras reservas.") : t("Cuando envíes una solicitud, aparecerá aquí con su estado.")}
          action={!orders.length ? <Button icon="calendar" onClick={() => navigate("/reservar")}>{t("Nueva solicitud")}</Button> : null}
        />
      )}

      <ConfirmDialog
        open={Boolean(cancelTarget)}
        onClose={() => setCancelTarget(null)}
        onConfirm={handleCancel}
        title={t("¿Cancelar la reserva?")}
        text={t("La reserva se cancelará y los ítems quedarán libres. Esta acción no se puede deshacer.")}
        confirmLabel={t("Sí, cancelar")}
        tone="danger"
      />
    </div>
  );
}
