import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../lib/store";
import { useI18n } from "../lib/useI18n";
import {
  PICKUP_TIMES,
  RETURN_TIMES,
  formatTimeRange,
  isBusinessDay,
  nextBusinessDay,
  todayISO,
  validateRange,
} from "../lib/dates";
import Icon from "../components/Icon";
import { Button, Field, InfoCallout, Input, Select, Stepper } from "../components/ui";

const TYPES = [
  { value: "all", label: "Todos", icon: "grid" },
  { value: "equipment", label: "Equipos", icon: "box" },
  { value: "space", label: "Espacios", icon: "space" },
];

export default function BookingDates() {
  const { state, setDraftRange } = useStore();
  const { t, lang } = useI18n();
  const navigate = useNavigate();
  const [form, setForm] = useState(() => {
    const fallbackDate = nextBusinessDay(1);
    return {
      fromDate: state.draftRange.fromDate || fallbackDate,
      fromTime: state.draftRange.fromTime || "09:00",
      toDate: state.draftRange.toDate || fallbackDate,
      toTime: state.draftRange.toTime || "12:00",
      type: state.draftRange.type || "all",
    };
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      fromDate: prev.fromDate || nextBusinessDay(1),
      toDate: prev.toDate || prev.fromDate || nextBusinessDay(1),
    }));
  }, []);

  function update(field, value) {
    setForm((prev) => {
      const next = { ...prev, [field]: value };
      if (field === "fromDate" && (!prev.toDate || prev.toDate < value)) next.toDate = value;
      if (field === "fromDate" && prev.fromDate !== value && prev.toDate === prev.fromDate) next.toDate = value;
      return next;
    });
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  function applyNextBusinessDay() {
    const date = nextBusinessDay(1);
    setForm((prev) => ({ ...prev, fromDate: date, toDate: date, fromTime: "09:00", toTime: "12:00" }));
    setErrors({});
  }

  function applyToday() {
    const date = todayISO();
    if (!isBusinessDay(date)) return;
    setForm((prev) => ({ ...prev, fromDate: date, toDate: date, fromTime: "09:00", toTime: "12:00" }));
    setErrors({});
  }

  function handleSubmit(event) {
    event.preventDefault();
    const validation = validateRange(form, lang);
    if (!validation.valid) {
      setErrors(validation.errors);
      const first = document.querySelector(".field-error .input, .field-error select");
      first?.focus();
      return;
    }
    setDraftRange(form);
    navigate("/catalogo");
  }

  const rangeText = form.fromDate
    ? `${form.fromDate === form.toDate ? "" : ""}${form.fromTime}–${form.toTime}`
    : "";

  return (
    <div className="page page-booking">
      <div className="page-topline">
        <Stepper step={1} />
      </div>
      <div className="booking-head">
        <div>
          <p className="eyebrow">{t("Nueva solicitud")}</p>
          <h1>{t("¿Qué necesitas reservar?")}</h1>
          <p className="section-subtitle">{t("Define el momento de uso para consultar la disponibilidad.")}</p>
        </div>
        <div className="schedule-card">
          <span className="schedule-icon"><Icon name="clock" size={20} /></span>
          <div>
            <strong>{t("Retiros")}</strong>
            <span>{t("L–V · 08:30–17:00")}</span>
          </div>
        </div>
      </div>

      <form className="booking-card" onSubmit={handleSubmit} noValidate>
        <div className="type-selector" role="group" aria-label={t("Tipo de recurso")}>
          {TYPES.map((type) => (
            <button
              key={type.value}
              type="button"
              className={`type-option ${form.type === type.value ? "is-active" : ""}`}
              onClick={() => update("type", type.value)}
              aria-pressed={form.type === type.value}
            >
              <Icon name={type.icon} size={18} />
              {t(type.label)}
            </button>
          ))}
        </div>

        <div className="booking-fields">
          <Field label={t("Fecha de retiro")} htmlFor="from-date" error={errors.fromDate} required={t("Obligatorio")}>
            <div className="input-with-icon">
              <Icon name="calendar" size={18} />
              <Input
                id="from-date"
                type="date"
                min={todayISO()}
                value={form.fromDate}
                onChange={(event) => update("fromDate", event.target.value)}
                aria-invalid={Boolean(errors.fromDate)}
              />
            </div>
          </Field>
          <Field label={t("Hora de retiro")} htmlFor="from-time" hint={t("Último retiro: 17:00")} error={errors.fromTime}>
            <Select
              id="from-time"
              value={form.fromTime}
              onChange={(event) => update("fromTime", event.target.value)}
              aria-invalid={Boolean(errors.fromTime)}
            >
              {PICKUP_TIMES.map((time) => (
                <option key={time} value={time}>{time}</option>
              ))}
            </Select>
          </Field>
          <Field label={t("Fecha de devolución")} htmlFor="to-date" error={errors.toDate} required={t("Obligatorio")}>
            <div className="input-with-icon">
              <Icon name="calendar" size={18} />
              <Input
                id="to-date"
                type="date"
                min={form.fromDate || todayISO()}
                value={form.toDate}
                onChange={(event) => update("toDate", event.target.value)}
                aria-invalid={Boolean(errors.toDate)}
              />
            </div>
          </Field>
          <Field label={t("Hora de devolución")} htmlFor="to-time" hint={t("Intervalos de 30 minutos")} error={errors.toTime}>
            <Select
              id="to-time"
              value={form.toTime}
              onChange={(event) => update("toTime", event.target.value)}
              aria-invalid={Boolean(errors.toTime)}
            >
              {RETURN_TIMES.map((time) => (
                <option key={time} value={time}>{time}</option>
              ))}
            </Select>
          </Field>
        </div>

        <div className="booking-footer">
          <InfoCallout tone="neutral" icon="info">
            {t("Se considera un margen de 30 min para revisión entre préstamos.")}
          </InfoCallout>
          <div className="booking-footer-actions">
            <div className="quick-dates">
              <button type="button" className="quick-date" onClick={applyToday} disabled={!isBusinessDay(todayISO())}>
                {t("Hoy")}
              </button>
              <button type="button" className="quick-date" onClick={applyNextBusinessDay}>
                {t("Próximo día hábil")}
              </button>
            </div>
            <Button type="submit" size="lg" iconRight="arrowRight">
              {t("Consultar disponibilidad")}
            </Button>
          </div>
        </div>
        {rangeText && !Object.keys(errors).length ? (
          <p className="booking-range-preview">
            <Icon name="calendarCheck" size={16} />
            {formatTimeRange(form.fromDate, form.fromTime, form.toDate, form.toTime, lang)}
          </p>
        ) : null}
      </form>

      <section className="how-it-works">
        <h2>{t("Cómo funciona")}</h2>
        <div className="how-grid">
          {[
            { n: 1, title: "Consulta", text: "Elige fechas y horas." },
            { n: 2, title: "Selecciona", text: "Agrega recursos disponibles." },
            { n: 3, title: "Envía", text: "La orden queda pendiente." },
          ].map((step) => (
            <div className="how-step" key={step.n}>
              <span className="how-number">{step.n}</span>
              <div>
                <strong>{t(step.title)}</strong>
                <p>{t(step.text)}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
