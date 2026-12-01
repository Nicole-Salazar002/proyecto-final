import React, { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useStore } from "../lib/store";
import { useI18n } from "../lib/useI18n";
import { getResource, pick } from "../data/catalog";
import { formatDateTime, formatTimeRange } from "../lib/dates";
import Icon from "../components/Icon";
import { Button, EmptyState, InfoCallout, ResourceImage, StatusBadge, Stepper } from "../components/ui";

export default function Confirmation() {
  const { id } = useParams();
  const { state, currentUser } = useStore();
  const { t, lang } = useI18n();
  const navigate = useNavigate();
  const order = state.orders.find((candidate) => candidate.id === id);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  if (!order) {
    return (
      <div className="page narrow-page">
        <EmptyState
          icon="clipboard"
          title={t("No encontramos esa página.")}
          action={<Button onClick={() => navigate("/mis-reservas")}>{t("Mis reservas")}</Button>}
        />
      </div>
    );
  }

  return (
    <div className="page page-confirmation">
      <Stepper step={4} />
      <div className="confirmation-hero">
        <span className="confirmation-icon"><Icon name="calendarCheck" size={34} /></span>
        <p className="eyebrow">{t("Solicitud enviada")}</p>
        <h1>{t("Tu solicitud está en revisión")}</h1>
        <p>{t("Recibimos tu solicitud. El estado inicial es Pendiente de aprobación; espera el correo de Bodega COCOA antes de retirar.")}</p>
        <div className="confirmation-code">
          <span>{t("Código de orden")}</span>
          <strong className="mono">{order.id}</strong>
          <StatusBadge status={order.status} />
        </div>
      </div>

      <div className="confirmation-grid">
        <section className="confirmation-card">
          <h2>{t("Resumen")}</h2>
          <div className="confirmation-summary-row">
            <span>{t("Horario")}</span>
            <strong>{formatTimeRange(order.fromDate, order.fromTime, order.toDate, order.toTime, lang)}</strong>
          </div>
          <div className="confirmation-summary-row">
            <span>{t("Solicitante")}</span>
            <strong>{currentUser?.name}</strong>
          </div>
          <div className="confirmation-summary-row">
            <span>{t("Enviada")}</span>
            <strong>{formatDateTime(order.createdAt, lang)}</strong>
          </div>
          <div className="confirmation-items">
            {order.items.map((item) => {
              const resource = getResource(item.resourceId);
              return (
                <div className="confirmation-item" key={item.id}>
                  <ResourceImage resource={resource} className="confirmation-item-image" />
                  <div>
                    <strong>{pick(item.name, lang)}</strong>
                    <span>{item.unitLabel} · {pick(resource?.category, lang)}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="confirmation-card">
          <h2>{t("Qué sigue")}</h2>
          <ol className="next-steps">
            <li>
              <span>1</span>
              <p>{t("Bodega COCOA revisa la disponibilidad y el perfil del solicitante.")}</p>
            </li>
            <li>
              <span>2</span>
              <p>{t("Recibirás un correo cuando la orden sea aprobada o rechazada.")}</p>
            </li>
            <li>
              <span>3</span>
              <p>{t("Si se aprueba, retira a la hora indicada. La tolerancia es de 30 minutos.")}</p>
            </li>
          </ol>
          <InfoCallout tone="info" icon="mail">
            {t("Correo simulado enviado a {email}.", { email: currentUser?.email })}
          </InfoCallout>
        </section>
      </div>

      <div className="confirmation-actions">
        <Button variant="secondary" icon="clipboard" onClick={() => navigate(`/mis-reservas/${order.id}`)}>
          {t("Ver mi reserva")}
        </Button>
        <Button icon="plus" onClick={() => navigate("/reservar")}>{t("Hacer otra solicitud")}</Button>
      </div>
      <p className="confirmation-note">
        <Icon name="shield" size={16} /> {t("No retires los equipos sin la aprobación.")}
      </p>
    </div>
  );
}
