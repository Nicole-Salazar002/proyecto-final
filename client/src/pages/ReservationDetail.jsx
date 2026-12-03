import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useStore } from "../lib/store";
import { useI18n } from "../lib/useI18n";
import { getResource, pick } from "../data/catalog";
import { formatDateTime, formatTimeRange, hoursUntil } from "../lib/dates";
import { getOrderRange } from "../lib/availability";
import Icon from "../components/Icon";
import {
  Button,
  ConfirmDialog,
  EmptyState,
  InfoCallout,
  ResourceImage,
  StatusBadge,
  useToast,
} from "../components/ui";
import { canCancelOrder } from "./MyReservations";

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

const EVENT_ICONS = {
  created: "calendar",
  approved: "checkCircle",
  rejected: "xCircle",
  in_progress: "box",
  returned: "checkCircle",
  cancelled: "xCircle",
  no_pickup: "alert",
  late: "alert",
  edited: "edit",
};

export default function ReservationDetail() {
  const { id } = useParams();
  const { state, currentUser, cancelOrder } = useStore();
  const { t, lang } = useI18n();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [confirmCancel, setConfirmCancel] = useState(false);
  const order = state.orders.find((candidate) => candidate.id === id);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  if (!order || order.userId !== currentUser?.id) {
    return (
      <div className="page narrow-page">
        <EmptyState
          icon="clipboard"
          title={t("No encontramos esa página.")}
          action={<Button onClick={() => navigate("/mis-reservas")}>{t("Volver a mis reservas")}</Button>}
        />
      </div>
    );
  }

  const range = getOrderRange(order);
  const cancellable = canCancelOrder(order);
  const approvedEvent = order.history.find((event) => event.event === "approved");
  const remaining = range ? hoursUntil(range.start) : 0;

  function handleCancel() {
    const result = cancelOrder(order.id);
    setConfirmCancel(false);
    if (!result.ok) {
      if (result.error === "too-late") toast(t("Ya no puedes cancelar: faltan menos de 60 minutos para el retiro."), "error");
      else toast(t("La cancelación ya no está disponible para esta reserva."), "error");
      return;
    }
    toast(t("Reserva cancelada. Los ítems quedaron libres."));
  }

  return (
    <div className="page page-reservation-detail">
      <button type="button" className="back-link" onClick={() => navigate("/mis-reservas")}>
        <Icon name="arrowLeft" size={17} />
        {t("Volver a mis reservas")}
      </button>

      <div className="detail-heading">
        <div>
          <p className="eyebrow">{t("Detalle de la reserva")}</p>
          <h1 className="mono">{order.id}</h1>
          <p className="section-subtitle">{formatTimeRange(order.fromDate, order.fromTime, order.toDate, order.toTime, lang)}</p>
        </div>
        <div className="detail-heading-actions">
          <StatusBadge status={order.status} />
          {cancellable ? (
            <Button variant="danger" size="sm" onClick={() => setConfirmCancel(true)}>{t("Cancelar reserva")}</Button>
          ) : null}
        </div>
      </div>

      {order.status === "rejected" ? (
        <InfoCallout tone="error" icon="xCircle" title={t("Motivo del rechazo")}>
          {order.rejectionReason || t("No especificado")}
        </InfoCallout>
      ) : null}
      {order.status === "cancelled" ? (
        <InfoCallout tone="neutral" icon="info" title={t("Motivo de cancelación")}>
          {order.cancellationReason || t("No especificado")}
        </InfoCallout>
      ) : null}
      {order.status === "approved" && remaining > 0 && remaining < 1 ? (
        <InfoCallout tone="warning" icon="clock">
          {t("Ya no puedes cancelar: faltan menos de 60 minutos para el retiro.")}
        </InfoCallout>
      ) : null}

      <div className="detail-layout">
        <section className="detail-main">
          <div className="detail-card">
            <h2>{t("Ítems de la orden")}</h2>
            <div className="detail-items">
              {order.items.map((item) => {
                const resource = getResource(item.resourceId);
                return (
                  <div className="detail-item" key={item.id}>
                    <ResourceImage resource={resource} className="detail-item-image" />
                    <div className="detail-item-copy">
                      <strong>{pick(item.name, lang)}</strong>
                      <span>{item.unitLabel} · {pick(resource?.category, lang)}</span>
                      <p>{pick(resource?.description, lang)}</p>
                    </div>
                    {order.status === "approved" ? (
                      <StatusBadge status="reserved" label={t("Reservado")} />
                    ) : order.status === "in_progress" ? (
                      <StatusBadge status="reserved" label={t("En uso")} />
                    ) : order.status === "returned" ? (
                      <StatusBadge status="returned" label={t("Devuelto")} />
                    ) : null}
                  </div>
                );
              })}
            </div>
            {order.note ? (
              <div className="detail-note">
                <span>{t("Nota de la solicitud")}</span>
                <p>{order.note}</p>
              </div>
            ) : null}
          </div>

          <div className="detail-card">
            <h2>{t("Historial de la orden")}</h2>
            <ol className="timeline">
              {[...order.history].reverse().map((event, index) => (
                <li key={`${event.at}-${index}`} className={index === 0 ? "is-current" : ""}>
                  <span className="timeline-icon"><Icon name={EVENT_ICONS[event.event] || "info"} size={17} /></span>
                  <div>
                    <strong>{t(EVENT_LABELS[event.event] || event.event)}</strong>
                    <span>{formatDateTime(event.at, lang)} · {event.by}</span>
                    {event.detail ? <p>{event.detail}</p> : null}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <aside className="detail-side">
          <div className="summary-card">
            <h2>{t("Resumen")}</h2>
            <div className="summary-row">
              <span>{t("Horario")}</span>
              <strong className="summary-range">{formatTimeRange(order.fromDate, order.fromTime, order.toDate, order.toTime, lang)}</strong>
            </div>
            <div className="summary-row">
              <span>{t("Solicitante")}</span>
              <strong>{currentUser.name}</strong>
            </div>
            <div className="summary-row">
              <span>{t("Contacto")}</span>
              <strong className="summary-email">{currentUser.email}</strong>
            </div>
            {approvedEvent ? (
              <div className="summary-row">
                <span>{t("Aprobada por")}</span>
                <strong>{approvedEvent.by}</strong>
              </div>
            ) : null}
            <div className="summary-divider" />
            <InfoCallout tone="neutral" icon="clock">
              {t("Puedes cancelar hasta 1 hora antes del retiro.")}
            </InfoCallout>
            <Button
              variant="secondary"
              className="summary-pdf"
              icon="download"
              disabled
              title={t("Disponible en la entrega final")}
            >
              {t("Descargar comprobante PDF")}
            </Button>
            <p className="summary-footnote">{t("El comprobante PDF se habilitará cuando la orden esté aprobada.")}</p>
            <p className="summary-footnote">{t("El reporte Excel y el comprobante PDF forman parte de la entrega final.")}</p>
          </div>
          <div className="help-card">
            <Icon name="mail" size={20} />
            <div>
              <strong>{t("¿Necesitas ayuda? Escribe a Bodega COCOA.")}</strong>
              <span>bodega@usfq.edu.ec</span>
            </div>
          </div>
        </aside>
      </div>

      <ConfirmDialog
        open={confirmCancel}
        onClose={() => setConfirmCancel(false)}
        onConfirm={handleCancel}
        title={t("¿Cancelar la reserva?")}
        text={t("La reserva se cancelará y los ítems quedarán libres. Esta acción no se puede deshacer.")}
        confirmLabel={t("Sí, cancelar")}
        tone="danger"
      />
    </div>
  );
}
