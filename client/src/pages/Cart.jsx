import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../lib/store";
import { useI18n } from "../lib/useI18n";
import { getResource, pick } from "../data/catalog";
import { formatTimeRange, validateRange } from "../lib/dates";
import { getUnitAvailability } from "../lib/availability";
import Icon from "../components/Icon";
import {
  Button,
  ConfirmDialog,
  EmptyState,
  InfoCallout,
  ResourceImage,
  Stepper,
  useToast,
} from "../components/ui";

export default function Cart() {
  const {
    state,
    removeCartItem,
    setCartNote,
    submitRequest,
    clearCartExpiredFlag,
  } = useStore();
  const { t, lang } = useI18n();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [confirmSubmit, setConfirmSubmit] = useState(false);
  const [removeTarget, setRemoveTarget] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const rangeValidation = validateRange(state.draftRange, lang);
  const range = rangeValidation.valid ? rangeValidation : null;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const items = useMemo(() => {
    return state.cart.items.map((item) => {
      const resource = getResource(item.resourceId);
      const unit = resource?.units.find((candidate) => candidate.id === item.unitId);
      const availability =
        resource && unit && range ? getUnitAvailability(resource, unit, range, state.orders) : null;
      return { item, resource, unit, availability };
    });
  }, [state.cart.items, state.orders, range]);

  const invalidItems = items.filter(({ availability }) => !availability?.available);

  function handleSubmit() {
    setSubmitError("");
    setSubmitting(true);
    window.setTimeout(() => {
      const result = submitRequest();
      setSubmitting(false);
      setConfirmSubmit(false);
      if (!result.ok) {
        if (result.error === "unavailable") {
          setSubmitError(t("Uno o más ítems ya no están disponibles. Quítalos o cambia el horario."));
        } else if (result.error === "blocked") {
          setSubmitError(t("Tu cuenta está bloqueada. Contacta a Bodega COCOA."));
        } else if (result.error === "range") {
          setSubmitError(t("Revisa las fechas y horas."));
        } else {
          setSubmitError(t("Ocurrió un error. Inténtalo de nuevo."));
        }
        return;
      }
      toast(t("Solicitud enviada"));
      navigate(`/solicitud/enviada/${result.order.id}`, { replace: true });
    }, 450);
  }

  if (!state.cart.items.length) {
    return (
      <div className="page narrow-page">
        <Stepper step={3} />
        {state.lastCartExpired ? (
          <InfoCallout tone="warning" icon="alert" className="cart-expired">
            <span>{t("Tu carrito se liberó después de 1 hora de inactividad. Vuelve a agregar los ítems.")}</span>
            <button type="button" className="callout-dismiss" onClick={clearCartExpiredFlag}>{t("Cerrar")}</button>
          </InfoCallout>
        ) : null}
        <EmptyState
          icon="cart"
          title={t("Tu carrito está vacío")}
          text={t("Explora el catálogo para agregar equipos o espacios.")}
          action={<Button icon="grid" onClick={() => navigate("/catalogo")}>{t("Ir al catálogo")}</Button>}
        />
      </div>
    );
  }

  return (
    <div className="page page-cart">
      <Stepper step={3} />
      <div className="page-heading">
        <div>
          <p className="eyebrow">{t("Nueva solicitud")}</p>
          <h1>{t("Tu carrito")}</h1>
          <p className="section-subtitle">{t("Revisa los ítems y el horario antes de enviar la solicitud.")}</p>
        </div>
        <Button variant="secondary" icon="arrowLeft" onClick={() => navigate("/catalogo")}>
          {t("Seguir explorando")}
        </Button>
      </div>

      {state.lastCartExpired ? (
        <InfoCallout tone="warning" icon="alert" className="cart-expired">
          <span>{t("Tu carrito se liberó después de 1 hora de inactividad. Vuelve a agregar los ítems.")}</span>
          <button type="button" className="callout-dismiss" onClick={clearCartExpiredFlag}>{t("Cerrar")}</button>
        </InfoCallout>
      ) : null}

      <div className="cart-layout">
        <section className="cart-items" aria-label={t("Ítems")}>
          <div className="cart-range-bar">
            <div className="cart-range-icon"><Icon name="calendar" size={20} /></div>
            <div>
              <strong>{t("Horario")}</strong>
              <span>
                {range
                  ? formatTimeRange(state.draftRange.fromDate, state.draftRange.fromTime, state.draftRange.toDate, state.draftRange.toTime, lang)
                  : t("Revisa las fechas y horas.")}
              </span>
            </div>
            <Button variant="ghost" size="sm" onClick={() => navigate("/reservar")}>{t("Cambiar")}</Button>
          </div>

          {items.map(({ item, resource, unit, availability }) => (
            <article className={`cart-item ${!availability?.available ? "is-invalid" : ""}`} key={item.id}>
              <ResourceImage resource={resource} className="cart-item-image" />
              <div className="cart-item-main">
                <div className="cart-item-top">
                  <div>
                    <h2>{pick(item.name, lang)}</h2>
                    <p className="cart-item-meta">
                      <span className="mono">{item.unitLabel}</span>
                      <span>·</span>
                      <span>{pick(resource?.category, lang)}</span>
                    </p>
                  </div>
                  <button type="button" className="cart-remove" onClick={() => setRemoveTarget(item)}>
                    <Icon name="trash" size={17} />
                    {t("Quitar")}
                  </button>
                </div>
                <p className="cart-item-description">{pick(resource?.description, lang)}</p>
                <div className="cart-item-foot">
                  {availability?.available ? (
                    <span className="inline-status inline-status-success"><Icon name="checkCircle" size={16} /> {t("Disponible")}</span>
                  ) : (
                    <span className="inline-status inline-status-danger"><Icon name="alert" size={16} /> {t("Ya no disponible")}</span>
                  )}
                  <span className="cart-item-time">{formatTimeRange(state.draftRange.fromDate, state.draftRange.fromTime, state.draftRange.toDate, state.draftRange.toTime, lang)}</span>
                </div>
              </div>
            </article>
          ))}

          <div className="cart-note-card">
            <label htmlFor="cart-note" className="field-label">{t("Notas o motivo de la reserva")}</label>
            <textarea
              id="cart-note"
              className="input textarea"
              rows={4}
              maxLength={500}
              value={state.cart.note}
              onChange={(event) => setCartNote(event.target.value)}
              placeholder={t("Ej. Proyecto de clase, rodaje, entrevista…")}
            />
            <div className="textarea-foot">
              <span>{t("{n}/500 caracteres", { n: state.cart.note.length })}</span>
            </div>
          </div>

          {submitError ? (
            <InfoCallout tone="error" icon="alert">{submitError}</InfoCallout>
          ) : null}
          {invalidItems.length ? (
            <InfoCallout tone="warning" icon="alert">
              {t("Uno o más ítems ya no están disponibles. Quítalos o cambia el horario.")}
            </InfoCallout>
          ) : null}
        </section>

        <aside className="cart-summary">
          <div className="summary-card">
            <h2>{t("Resumen")}</h2>
            <div className="summary-row">
              <span>{t("Ítems")}</span>
              <strong>{state.cart.items.length}</strong>
            </div>
            <div className="summary-row">
              <span>{t("Horario")}</span>
              <strong className="summary-range">
                {range
                  ? formatTimeRange(state.draftRange.fromDate, state.draftRange.fromTime, state.draftRange.toDate, state.draftRange.toTime, lang)
                  : t("Revisa las fechas y horas.")}
              </strong>
            </div>
            <div className="summary-row">
              <span>{t("Costo")}</span>
              <strong className="summary-free">{t("Sin costo")}</strong>
            </div>
            <div className="summary-divider" />
            <InfoCallout tone="neutral" icon="clock">
              {t("Puedes cancelar sin penalización hasta 1 hora antes del retiro.")}
            </InfoCallout>
            <InfoCallout tone="neutral" icon="info">
              {t("Tu carrito se guarda por 1 hora de inactividad.")}
            </InfoCallout>
            <Button
              size="lg"
              className="summary-submit"
              onClick={() => setConfirmSubmit(true)}
              disabled={Boolean(invalidItems.length) || !range}
              iconRight="arrowRight"
            >
              {t("Enviar solicitud")}
            </Button>
            <p className="summary-footnote">
              <Icon name="shield" size={15} />
              {t("La solicitud queda Pendiente de aprobación. No retires los equipos sin la aprobación.")}
            </p>
          </div>
        </aside>
      </div>

      <ConfirmDialog
        open={confirmSubmit}
        onClose={() => setConfirmSubmit(false)}
        onConfirm={handleSubmit}
        title={t("¿Enviar la solicitud?")}
        text={t("La orden quedará Pendiente de aprobación. No retires los ítems hasta recibir el correo de Bodega COCOA.")}
        confirmLabel={t("Sí, enviar")}
        cancelLabel={t("No, revisar")}
        loading={submitting}
      />

      <ConfirmDialog
        open={Boolean(removeTarget)}
        onClose={() => setRemoveTarget(null)}
        onConfirm={() => {
          removeCartItem(removeTarget.id);
          setRemoveTarget(null);
          toast(t("Ítem quitado"), "info");
        }}
        title={t("¿Quitar este ítem?")}
        text={t("El ítem dejará de formar parte de tu solicitud.")}
        confirmLabel={t("Quitar")}
        tone="danger"
      />
    </div>
  );
}
