import React, { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useStore } from "../../lib/store";
import { useI18n } from "../../lib/useI18n";
import { getResource, pick } from "../../data/catalog";
import { formatDateTime, formatTimeRange } from "../../lib/dates";
import { findApprovalConflicts, getOrderRange, getUnitAvailability } from "../../lib/availability";
import Icon from "../../components/Icon";
import {
  Avatar,
  Badge,
  Button,
  ConfirmDialog,
  EmptyState,
  InfoCallout,
  Modal,
  ReliabilityBar,
  ResourceImage,
  StatusBadge,
  useToast,
} from "../../components/ui";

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

export default function AdminRequestDetail() {
  const { id } = useParams();
  const {
    state,
    approveOrder,
    rejectOrder,
    setOrderStatus,
    noPickupOrder,
    registerLate,
    removeOrderItem,
    reassignOrderItem,
  } = useStore();
  const { t, lang } = useI18n();
  const { toast } = useToast();
  const navigate = useNavigate();
  const order = state.orders.find((candidate) => candidate.id === id);
  const requester = state.users.find((user) => user.id === order?.userId);
  const [editing, setEditing] = useState(false);
  const [rejectOpen, setRejectOpen] = useState(false);
  const [rejectReason, setRejectReason] = useState("");
  const [rejectError, setRejectError] = useState("");
  const [confirm, setConfirm] = useState(null);
  const [reassignItem, setReassignItem] = useState(null);
  const [reassignUnit, setReassignUnit] = useState("");
  const [busy, setBusy] = useState(false);

  const range = order ? getOrderRange(order) : null;
  const conflicts = useMemo(() => {
    if (!order || order.status !== "pending") return [];
    return findApprovalConflicts(order, state.orders, state.resources);
  }, [order, state.orders, state.resources]);

  if (!order) {
    return (
      <div className="admin-page">
        <EmptyState
          icon="clipboard"
          title={t("No encontramos esa página.")}
          action={<Button onClick={() => navigate("/admin/solicitudes")}>{t("Volver a solicitudes")}</Button>}
        />
      </div>
    );
  }

  const isPending = order.status === "pending";
  const isApproved = order.status === "approved";
  const isInProgress = order.status === "in_progress";

  function runAction(action, successMessage) {
    setBusy(true);
    window.setTimeout(() => {
      const result = action();
      setBusy(false);
      setConfirm(null);
      if (!result.ok) {
        if (result.error === "conflict") toast(t("No se puede aprobar: hay ítems sin disponibilidad."), "error");
        else if (result.error === "active-reservations") toast(t("No se puede cambiar el estado de una unidad con reservas activas."), "error");
        else toast(t("Ocurrió un error. Inténtalo de nuevo."), "error");
        return;
      }
      if (successMessage) toast(successMessage);
    }, 350);
  }

  function askApprove() {
    if (!order.items.length) {
      toast(t("La orden no tiene ítems. Agrega o rechaza la solicitud."), "error");
      return;
    }
    if (conflicts.length) {
      toast(t("No se puede aprobar: hay ítems sin disponibilidad."), "error");
      return;
    }
    setConfirm({
      title: t("¿Aprobar la orden {code}?", { code: order.id }),
      text: t("Los ítems quedarán bloqueados en el horario solicitado y se enviará un correo al solicitante."),
      label: t("Aprobar orden"),
      tone: "primary",
      action: () => approveOrder(order.id),
      success: t("Orden aprobada. El solicitante recibió el comprobante por correo."),
    });
  }

  function submitReject() {
    if (!rejectReason.trim()) {
      setRejectError(t("Escribe el motivo del rechazo."));
      return;
    }
    setBusy(true);
    window.setTimeout(() => {
      const result = rejectOrder(order.id, rejectReason);
      setBusy(false);
      if (!result.ok) {
        setRejectError(t("Ocurrió un error. Inténtalo de nuevo."));
        return;
      }
      setRejectOpen(false);
      setRejectReason("");
      toast(t("Orden rechazada. El motivo se envió al solicitante."));
    }, 350);
  }

  const reassignAvailability = reassignItem
    ? getResource(reassignItem.resourceId)?.units
        .filter((unit) => unit.id !== reassignItem.unitId)
        .map((unit) => ({
          unit,
          availability: getUnitAvailability(
            getResource(reassignItem.resourceId),
            unit,
            range,
            state.orders.filter((candidate) => candidate.id !== order.id)
          ),
        }))
        .filter((entry) => entry.availability.available)
    : [];

  function submitReassign() {
    if (!reassignUnit) {
      toast(t("Selecciona una unidad válida."), "error");
      return;
    }
    const result = reassignOrderItem(order.id, reassignItem.id, reassignUnit);
    if (!result.ok) {
      toast(t("No hay otra unidad disponible para este horario."), "error");
      return;
    }
    toast(t("Unidad reasignada."));
    setReassignItem(null);
    setReassignUnit("");
  }

  return (
    <div className="admin-page">
      <button type="button" className="back-link" onClick={() => navigate("/admin/solicitudes")}>
        <Icon name="arrowLeft" size={17} />
        {t("Volver a solicitudes")}
      </button>

      <div className="admin-page-heading">
        <div>
          <p className="eyebrow">{t("Solicitudes")}</p>
          <h1 className="mono">{order.id}</h1>
          <p className="section-subtitle">{formatTimeRange(order.fromDate, order.fromTime, order.toDate, order.toTime, lang)}</p>
        </div>
        <div className="detail-heading-actions">
          <StatusBadge status={order.status} />
        </div>
      </div>

      {conflicts.length ? (
        <InfoCallout tone="error" icon="alert" title={t("Hay unidades no disponibles")}>
          <p>{t("Edita el carrito o rechaza la orden antes de aprobar.")}</p>
          <ul className="conflict-list">
            {conflicts.map((conflict, index) => (
              <li key={index}>
                {conflict.item ? pick(conflict.item.name, lang) : t("Ítem")} · {conflict.item?.unitLabel} — {conflict.reason === "reserved" ? t("Reservado") : conflict.reason === "maintenance" ? t("En mantenimiento") : t("No disponible")}
              </li>
            ))}
          </ul>
        </InfoCallout>
      ) : null}

      <div className="detail-layout admin-request-layout">
        <section className="detail-main">
          <div className="detail-card">
            <div className="admin-card-head">
              <div>
                <h2>{t("Ítems de la orden")}</h2>
                <p>{isPending ? t("Los ítems de una solicitud pendiente no bloquean el inventario.") : t("La orden completa se aprueba o rechaza como una sola unidad.")}</p>
              </div>
              {isPending ? (
                <Button variant={editing ? "secondary" : "ghost"} size="sm" icon={editing ? "check" : "edit"} onClick={() => setEditing((value) => !value)}>
                  {editing ? t("Guardar cambios") : t("Editar carrito")}
                </Button>
              ) : null}
            </div>

            {order.items.length ? (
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
                      {editing && isPending ? (
                        <div className="detail-item-edit">
                          <Button variant="ghost" size="sm" icon="refresh" onClick={() => { setReassignItem(item); setReassignUnit(""); }}>
                            {t("Reasignar")}
                          </Button>
                          <Button variant="ghost" size="sm" icon="trash" onClick={() => {
                            const result = removeOrderItem(order.id, item.id);
                            if (result.ok) toast(t("Ítem quitado de la orden."), "info");
                          }}>
                            {t("Quitar")}
                          </Button>
                        </div>
                      ) : (
                        <Badge tone="info">{item.unitLabel}</Badge>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <InfoCallout tone="warning" icon="alert">{t("La orden no tiene ítems. Agrega o rechaza la solicitud.")}</InfoCallout>
            )}

            {order.note ? (
              <div className="detail-note">
                <span>{t("Nota del solicitante")}</span>
                <p>{order.note}</p>
              </div>
            ) : null}

            {isPending ? (
              <div className="decision-bar">
                <div>
                  <strong>{t("Decisión")}</strong>
                  <p>{t("La aprobación bloquea todos los ítems en el horario solicitado.")}</p>
                </div>
                <div className="decision-actions">
                  <Button variant="danger" icon="xCircle" onClick={() => setRejectOpen(true)} disabled={busy}>
                    {t("Rechazar orden")}
                  </Button>
                  <Button icon="checkCircle" onClick={askApprove} disabled={busy || Boolean(conflicts.length)}>
                    {t("Aprobar orden completa")}
                  </Button>
                </div>
              </div>
            ) : isApproved || isInProgress ? (
              <div className="decision-bar">
                <div>
                  <strong>{t("Acciones de la orden")}</strong>
                  <p>{t("Registra el retiro, la devolución o una incidencia.")}</p>
                </div>
                <div className="decision-actions">
                  {isApproved ? (
                    <Button variant="secondary" icon="box" onClick={() => setConfirm({
                      title: t("¿Registrar el retiro?"),
                      text: t("La orden pasará a En curso y el solicitante recibirá una notificación."),
                      label: t("Registrar retiro"),
                      tone: "primary",
                      action: () => setOrderStatus(order.id, "in_progress"),
                      success: t("Estado actualizado."),
                    })}>
                      {t("Registrar retiro")}
                    </Button>
                  ) : null}
                  {isInProgress ? (
                    <Button variant="secondary" icon="checkCircle" onClick={() => setConfirm({
                      title: t("¿Registrar la devolución?"),
                      text: t("La orden pasará a Devuelta y los ítems quedarán libres."),
                      label: t("Registrar devolución"),
                      tone: "primary",
                      action: () => setOrderStatus(order.id, "returned"),
                      success: t("Estado actualizado."),
                    })}>
                      {t("Registrar devolución")}
                    </Button>
                  ) : null}
                  {isApproved ? (
                    <Button variant="ghost" icon="alert" onClick={() => setConfirm({
                      title: t("¿Cerrar por no retirado?"),
                      text: t("La orden se cerrará como Cancelada con motivo No retirado y los ítems quedarán libres."),
                      label: t("Cerrar por no retirado"),
                      tone: "danger",
                      action: () => noPickupOrder(order.id),
                      success: t("Orden cerrada por no retirado. Los ítems quedaron libres."),
                    })}>
                      {t("Cerrar por no retirado")}
                    </Button>
                  ) : null}
                  {isApproved || isInProgress ? (
                    <Button variant="ghost" icon="clock" onClick={() => setConfirm({
                      title: t("¿Registrar retraso?"),
                      text: t("Se registrará un incidente y se bloqueará la cuenta del solicitante por 2 semanas."),
                      label: t("Registrar retraso"),
                      tone: "danger",
                      action: () => registerLate(order.id),
                      success: t("Retraso registrado. Se aplicó un bloqueo de 2 semanas."),
                    })}>
                      {t("Registrar retraso")}
                    </Button>
                  ) : null}
                  {isApproved || isInProgress ? (
                    <Button variant="danger" icon="xCircle" onClick={() => setConfirm({
                      title: t("¿Cancelar la orden?"),
                      text: t("La orden se cancelará y los ítems quedarán libres."),
                      label: t("Cancelar orden"),
                      tone: "danger",
                      action: () => setOrderStatus(order.id, "cancelled"),
                      success: t("Orden cancelada."),
                    })}>
                      {t("Cancelar orden")}
                    </Button>
                  ) : null}
                </div>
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
          <div className="summary-card profile-card">
            <div className="profile-head">
              <Avatar name={requester?.name || ""} size="lg" />
              <div>
                <strong>{requester?.name}</strong>
                <span>{requester?.email}</span>
              </div>
            </div>
            <div className="profile-stats">
              <div>
                <span>{t("Semestre")}</span>
                <strong>{requester?.semester || "—"}</strong>
              </div>
              <div>
                <span>{t("Nivel de uso")}</span>
                <strong>{t(requester?.usageLevel || "—")}</strong>
              </div>
              <div>
                <span>{t("Incidentes")}</span>
                <strong>{requester?.incidents.length || 0}</strong>
              </div>
            </div>
            <div className="profile-subjects">
              <span>{t("Materias")}</span>
              <p>{requester?.subjects?.join(" · ") || "—"}</p>
            </div>
            <div className="profile-reliability">
              <div>
                <span>{t("Confiabilidad")}</span>
                <ReliabilityBar value={requester?.reliability || 0} />
              </div>
              {requester?.blockedUntil ? (
                <Badge tone="danger" icon="lock">{t("Bloqueada hasta {date}", { date: requester.blockedUntil })}</Badge>
              ) : (
                <Badge tone="success" icon="checkCircle">{t("Sin bloqueo activo")}</Badge>
              )}
            </div>
            {requester?.incidents?.length ? (
              <div className="profile-incidents">
                <span>{t("Historial de incidentes")}</span>
                <ul>
                  {requester.incidents.slice(0, 3).map((incident) => (
                    <li key={incident.id}>
                      <strong>{t(incident.type === "retraso" ? "Retraso" : incident.type === "danio" ? "Daño" : "Extravío")}</strong>
                      <span>{incident.note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>

          <div className="summary-card">
            <h2>{t("Resumen")}</h2>
            <div className="summary-row">
              <span>{t("Horario")}</span>
              <strong className="summary-range">{formatTimeRange(order.fromDate, order.fromTime, order.toDate, order.toTime, lang)}</strong>
            </div>
            <div className="summary-row">
              <span>{t("Solicitante")}</span>
              <strong>{requester?.name}</strong>
            </div>
            <div className="summary-row">
              <span>{t("Contacto")}</span>
              <strong className="summary-email">{requester?.email}</strong>
            </div>
            <div className="summary-divider" />
            <InfoCallout tone="neutral" icon="mail">
              {t("El prototipo no envía correos reales.")}
            </InfoCallout>
          </div>
        </aside>
      </div>

      <ConfirmDialog
        open={Boolean(confirm)}
        onClose={() => setConfirm(null)}
        onConfirm={() => {
          if (!confirm) return;
          runAction(confirm.action, confirm.success);
        }}
        title={confirm?.title || ""}
        text={confirm?.text || ""}
        confirmLabel={confirm?.label}
        tone={confirm?.tone === "danger" ? "danger" : "primary"}
        loading={busy}
      />

      <Modal
        open={rejectOpen}
        onClose={() => { setRejectOpen(false); setRejectError(""); }}
        title={t("¿Rechazar la orden {code}?", { code: order.id })}
        description={t("Indica el motivo. El solicitante lo recibirá por correo.")}
        size="sm"
        footer={
          <>
            <Button variant="secondary" onClick={() => setRejectOpen(false)}>{t("Cancelar")}</Button>
            <Button variant="danger" onClick={submitReject} loading={busy}>{t("Rechazar orden")}</Button>
          </>
        }
      >
        <div className="field">
          <label className="field-label" htmlFor="reject-reason">{t("Motivo del rechazo")} <span className="field-required">({t("Obligatorio")})</span></label>
          <textarea
            id="reject-reason"
            className="input textarea"
            rows={4}
            value={rejectReason}
            onChange={(event) => { setRejectReason(event.target.value); setRejectError(""); }}
            placeholder={t("Ej. El equipo no está disponible en ese horario.")}
          />
          {rejectError ? <p className="field-message field-message-error"><Icon name="alert" size={15} />{rejectError}</p> : null}
        </div>
      </Modal>

      <Modal
        open={Boolean(reassignItem)}
        onClose={() => setReassignItem(null)}
        title={t("Reasignar unidad")}
        description={t("Solo se muestran unidades libres para el horario de la orden.")}
        size="md"
        footer={
          <>
            <Button variant="secondary" onClick={() => setReassignItem(null)}>{t("Cancelar")}</Button>
            <Button onClick={submitReassign} disabled={!reassignUnit}>{t("Reasignar")}</Button>
          </>
        }
      >
        {reassignAvailability.length ? (
          <div className="unit-grid">
            {reassignAvailability.map(({ unit }) => (
              <button
                key={unit.id}
                type="button"
                className={`unit-chip ${reassignUnit === unit.id ? "is-selected" : ""}`}
                aria-pressed={reassignUnit === unit.id}
                onClick={() => setReassignUnit(unit.id)}
              >
                <span className="unit-label">{unit.label}</span>
                <span className="unit-state">{t("Disponible")}</span>
                {reassignUnit === unit.id ? <Icon name="check" size={16} className="unit-check" /> : null}
              </button>
            ))}
          </div>
        ) : (
          <InfoCallout tone="warning" icon="alert">{t("No hay otra unidad disponible para este horario.")}</InfoCallout>
        )}
      </Modal>
    </div>
  );
}
