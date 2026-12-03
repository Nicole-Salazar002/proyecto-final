import React, { useEffect, useMemo, useState } from "react";
import { useStore } from "../../lib/store";
import { useI18n } from "../../lib/useI18n";
import { CATEGORIES, pick } from "../../data/catalog";
import { formatTimeRange, validateRange } from "../../lib/dates";
import { getResourceAvailability, getUnitReservations } from "../../lib/availability";
import Icon from "../../components/Icon";
import {
  Badge,
  Button,
  EmptyState,
  Field,
  IconButton,
  Input,
  Modal,
  ResourceImage,
  SearchInput,
  Select,
  StatusBadge,
  Tabs,
  useToast,
} from "../../components/ui";

const UNIT_STATUSES = [
  { value: "available", label: "Disponible" },
  { value: "maintenance", label: "En mantenimiento" },
  { value: "damaged", label: "Dañado" },
  { value: "lost", label: "Extraviado" },
];

function UnitRow({ resource, unit, orders, range, setUnitStatus, toast, t, lang }) {
  const [status, setStatus] = useState(unit.status);
  const [saving, setSaving] = useState(false);
  const reservations = getUnitReservations(resource.id, unit.id, orders);
  const hasActiveReservations = reservations.some((order) => {
    const rangeOrder = order.fromDate && order.toDate;
    return rangeOrder && `${order.toDate}T${order.toTime}` >= new Date().toISOString().slice(0, 16);
  });

  useEffect(() => {
    setStatus(unit.status);
  }, [unit.status]);

  function save() {
    setSaving(true);
    window.setTimeout(() => {
      const result = setUnitStatus(resource.id, unit.id, status);
      setSaving(false);
      if (!result.ok) {
        toast(
          result.error === "active-reservations"
            ? t("No se puede cambiar el estado de una unidad con reservas activas.")
            : t("Ocurrió un error. Inténtalo de nuevo."),
          "error"
        );
        setStatus(unit.status);
        return;
      }
      toast(t("Estado de la unidad actualizado."));
    }, 250);
  }

  return (
    <div className="unit-admin-row">
      <div className="unit-admin-head">
        <span className="unit-admin-label mono">{unit.label}</span>
        <StatusBadge status={unit.status} />
      </div>
      <div className="unit-admin-controls">
        <Select
          value={status}
          onChange={(event) => setStatus(event.target.value)}
          aria-label={t("Estado de la unidad")}
          disabled={hasActiveReservations}
        >
          {UNIT_STATUSES.map((option) => (
            <option key={option.value} value={option.value}>{t(option.label)}</option>
          ))}
        </Select>
        <Button
          size="sm"
          variant="secondary"
          onClick={save}
          loading={saving}
          disabled={status === unit.status || hasActiveReservations}
        >
          {t("Guardar estado")}
        </Button>
      </div>
      {reservations.length ? (
        <div className="unit-admin-reservations">
          <span>{t("Reservas de esta unidad")}</span>
          <ul>
            {reservations.slice(0, 4).map((order) => (
              <li key={order.id}>
                <strong className="mono">{order.id}</strong>
                <span>{formatTimeRange(order.fromDate, order.fromTime, order.toDate, order.toTime, lang)}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <p className="unit-admin-empty">{t("Sin reservas para esta unidad.")}</p>
      )}
      {hasActiveReservations ? (
        <p className="unit-admin-warning"><Icon name="alert" size={15} /> {t("No se puede cambiar el estado de una unidad con reservas activas.")}</p>
      ) : null}
    </div>
  );
}

export default function Inventory() {
  const { state, setUnitStatus, addUnit, addResource, updateResource } = useStore();
  const { t, lang } = useI18n();
  const { toast } = useToast();
  const [tab, setTab] = useState("equipment");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [unitResourceId, setUnitResourceId] = useState(null);
  const unitResource = useMemo(
    () => state.resources.find((resource) => resource.id === unitResourceId) || null,
    [state.resources, unitResourceId]
  );
  const [addOpen, setAddOpen] = useState(false);
  const [addKind, setAddKind] = useState("equipment");
  const [editResource, setEditResource] = useState(null);
  const [form, setForm] = useState(emptyForm("equipment"));
  const [formErrors, setFormErrors] = useState({});

  const rangeValidation = validateRange(state.draftRange, lang);
  const range = rangeValidation.valid ? rangeValidation : null;

  function emptyForm(kind = "equipment") {
    return {
      kind,
      nameEs: "",
      nameEn: "",
      categoryKey: kind === "space" ? "espacios" : "camaras",
      descriptionEs: "",
      descriptionEn: "",
      units: 1,
      capacity: 8,
      location: "",
      soloProfesores: false,
      extendedHours: false,
    };
  }

  const resources = useMemo(() => {
    const term = search.trim().toLowerCase();
    return state.resources
      .filter((resource) => resource.kind === tab)
      .filter((resource) => category === "all" || resource.categoryKey === category)
      .filter((resource) => {
        if (!term) return true;
        return `${resource.name.es} ${resource.name.en} ${resource.category.es}`.toLowerCase().includes(term);
      });
  }, [state.resources, tab, category, search]);

  const categories = useMemo(() => {
    return Array.from(new Set(state.resources.filter((resource) => resource.kind === tab).map((resource) => resource.categoryKey)));
  }, [state.resources, tab]);

  function openAdd(kind = tab) {
    setAddKind(kind);
    setForm(emptyForm(kind));
    setFormErrors({});
    setAddOpen(true);
  }

  function openEdit(resource) {
    setEditResource(resource);
    setForm({
      kind: resource.kind,
      nameEs: resource.name.es,
      nameEn: resource.name.en,
      categoryKey: resource.categoryKey,
      descriptionEs: resource.description.es,
      descriptionEn: resource.description.en,
      units: resource.units.length,
      capacity: resource.capacity || 8,
      location: resource.location || "",
      soloProfesores: resource.soloProfesores,
      extendedHours: resource.extendedHours,
    });
    setFormErrors({});
  }

  function validateForm() {
    const errors = {};
    if (!form.nameEs.trim()) errors.nameEs = t("Este campo es obligatorio.");
    if (!form.nameEn.trim()) errors.nameEn = t("Este campo es obligatorio.");
    if (!form.descriptionEs.trim()) errors.descriptionEs = t("Este campo es obligatorio.");
    setFormErrors(errors);
    return !Object.keys(errors).length;
  }

  function submitAdd() {
    if (!validateForm()) return;
    const result = addResource(form);
    if (!result.ok) {
      toast(t("Ocurrió un error. Inténtalo de nuevo."), "error");
      return;
    }
    toast(t("Recurso creado."));
    setAddOpen(false);
  }

  function submitEdit() {
    if (!validateForm()) return;
    updateResource(editResource.id, form);
    toast(t("Recurso actualizado."));
    setEditResource(null);
  }

  return (
    <div className="admin-page">
      <div className="admin-page-heading">
        <div>
          <p className="eyebrow">{t("Panel administrativo")}</p>
          <h1>{t("Inventario")}</h1>
          <p className="section-subtitle">{t("Gestiona equipos, espacios, unidades y estados operativos.")}</p>
        </div>
        <Button icon="plus" onClick={() => openAdd(tab)}>{t(tab === "equipment" ? "Agregar equipo" : "Agregar espacio")}</Button>
      </div>

      <div className="admin-toolbar">
        <Tabs
          items={[
            { value: "equipment", label: t("Equipos"), count: state.resources.filter((resource) => resource.kind === "equipment").length },
            { value: "space", label: t("Espacios"), count: state.resources.filter((resource) => resource.kind === "space").length },
          ]}
          value={tab}
          onChange={setTab}
        />
        <div className="admin-toolbar-right">
          <SearchInput value={search} onChange={setSearch} placeholder={t("Buscar en inventario")} />
          <Select value={category} onChange={(event) => setCategory(event.target.value)} aria-label={t("Categoría")}>
            <option value="all">{t("Todas las categorías")}</option>
            {categories.map((key) => (
              <option key={key} value={key}>{pick(CATEGORIES[key], lang)}</option>
            ))}
          </Select>
        </div>
      </div>

      {resources.length ? (
        <div className="admin-card admin-table-card">
          <div className="admin-table-wrap">
            <table className="admin-table inventory-table">
              <caption className="sr-only">{t("Inventario")}</caption>
              <thead>
                <tr>
                  <th scope="col">{t("Modelo")}</th>
                  <th scope="col">{t("Unidades")}</th>
                  <th scope="col">{t("Disponibles")}</th>
                  <th scope="col">{t("Estado")}</th>
                  <th scope="col">{t("Acciones")}</th>
                </tr>
              </thead>
              <tbody>
                {resources.map((resource) => {
                  const availability = range
                    ? getResourceAvailability(resource, range, state.orders, { includeHidden: true })
                    : { availableCount: 0, total: resource.units.length };
                  const maintenance = resource.units.filter((unit) => unit.status === "maintenance").length;
                  const damaged = resource.units.filter((unit) => ["damaged", "lost"].includes(unit.status)).length;
                  return (
                    <tr key={resource.id}>
                      <td data-label={t("Modelo")}>
                        <div className="table-resource">
                          <ResourceImage resource={resource} className="table-resource-image" />
                          <div>
                            <strong>{pick(resource.name, lang)}</strong>
                            <span>{pick(resource.category, lang)} · {resource.soloProfesores ? t("Solo profesores") : t("Estudiantes y profesores")}</span>
                          </div>
                        </div>
                      </td>
                      <td data-label={t("Unidades")}><span className="mono">{resource.units.length}</span></td>
                      <td data-label={t("Disponibles")}>
                        <span className="inventory-available">{availability.availableCount} / {availability.total}</span>
                      </td>
                      <td data-label={t("Estado")}>
                        <div className="inventory-statuses">
                          {maintenance ? <Badge tone="warning">{t("Mantenimiento")} {maintenance}</Badge> : null}
                          {damaged ? <Badge tone="danger">{t("Dañado")} {damaged}</Badge> : null}
                          {!maintenance && !damaged ? <Badge tone="success">{t("Disponible")}</Badge> : null}
                        </div>
                      </td>
                      <td data-label={t("Acciones")}>
                        <div className="table-actions">
                          <Button size="sm" variant="secondary" onClick={() => setUnitResourceId(resource.id)}>
                            {t("Ver unidades")}
                          </Button>
                          <IconButton label={t("Editar")} icon="edit" onClick={() => openEdit(resource)} />
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <EmptyState
          icon="box"
          title={t("No hay recursos con esos filtros.")}
          action={<Button variant="secondary" onClick={() => { setSearch(""); setCategory("all"); }}>{t("Limpiar filtros")}</Button>}
        />
      )}

      <Modal
        open={Boolean(unitResource)}
        onClose={() => setUnitResourceId(null)}
        title={unitResource ? pick(unitResource.name, lang) : ""}
        description={unitResource ? pick(unitResource.description, lang) : ""}
        size="lg"
        footer={
          <>
            {unitResource?.kind === "equipment" ? (
              <Button
                variant="secondary"
                icon="plus"
                onClick={() => {
                  const result = addUnit(unitResource.id);
                  if (result.ok) toast(t("Unidad agregada al modelo."));
                }}
              >
                {t("Agregar unidad")}
              </Button>
            ) : null}
            <Button onClick={() => setUnitResourceId(null)}>{t("Cerrar")}</Button>
          </>
        }
      >
        {unitResource ? (
          <div className="unit-admin">
            <div className="unit-admin-summary">
              <ResourceImage resource={unitResource} className="unit-admin-image" />
              <div>
                <Badge tone="neutral">{pick(unitResource.category, lang)}</Badge>
                {unitResource.soloProfesores ? <Badge tone="dark" icon="shield">{t("Solo profesores")}</Badge> : null}
                <p>
                  {unitResource.kind === "space"
                    ? `${unitResource.capacity} ${t("personas")} · ${unitResource.location}`
                    : t(unitResource.units.length === 1 ? "{n} unidad" : "{n} unidades", { n: unitResource.units.length })}
                </p>
              </div>
            </div>
            <div className="unit-admin-list">
              {unitResource.units.map((unit) => (
                <UnitRow
                  key={unit.id}
                  resource={unitResource}
                  unit={unit}
                  orders={state.orders}
                  range={range}
                  setUnitStatus={setUnitStatus}
                  toast={toast}
                  t={t}
                  lang={lang}
                />
              ))}
            </div>
            <p className="unit-admin-hint">
              <Icon name="info" size={16} />
              {t("En mantenimiento es visible para estudiantes, pero no reservable.")} {t("Dañado y extraviado solo son visibles para administración.")}
            </p>
          </div>
        ) : null}
      </Modal>

      <Modal
        open={addOpen}
        onClose={() => setAddOpen(false)}
        title={t(addKind === "space" ? "Agregar espacio" : "Agregar equipo")}
        size="lg"
        footer={
          <>
            <Button variant="secondary" onClick={() => setAddOpen(false)}>{t("Cancelar")}</Button>
            <Button onClick={submitAdd}>{t(addKind === "space" ? "Crear espacio" : "Crear equipo")}</Button>
          </>
        }
      >
        <ResourceForm
          form={form}
          setForm={setForm}
          errors={formErrors}
          kind={addKind}
          setKind={(kind) => {
            setAddKind(kind);
            setForm((prev) => ({ ...prev, kind, categoryKey: kind === "space" ? "espacios" : prev.categoryKey === "espacios" ? "camaras" : prev.categoryKey }));
          }}
          t={t}
          lang={lang}
        />
      </Modal>

      <Modal
        open={Boolean(editResource)}
        onClose={() => setEditResource(null)}
        title={t("Editar recurso")}
        size="lg"
        footer={
          <>
            <Button variant="secondary" onClick={() => setEditResource(null)}>{t("Cancelar")}</Button>
            <Button onClick={submitEdit}>{t("Guardar recurso")}</Button>
          </>
        }
      >
        <ResourceForm form={form} setForm={setForm} errors={formErrors} kind={form.kind} setKind={(kind) => setForm((prev) => ({ ...prev, kind }))} t={t} lang={lang} editing />
      </Modal>
    </div>
  );
}

function ResourceForm({ form, setForm, errors, kind, setKind, t, lang, editing = false }) {
  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }
  const categoryOptions = Object.entries(CATEGORIES).filter(([key]) => key !== "espacios");

  return (
    <div className="resource-form">
      <div className="resource-form-row">
        <Field label={t("Tipo de recurso")} htmlFor="resource-kind">
          <Select id="resource-kind" value={kind} onChange={(event) => setKind(event.target.value)} disabled={editing}>
            <option value="equipment">{t("Equipo")}</option>
            <option value="space">{t("Espacio")}</option>
          </Select>
        </Field>
        <Field label={t("Categoría")} htmlFor="resource-category">
          <Select id="resource-category" value={form.categoryKey} onChange={(event) => update("categoryKey", event.target.value)}>
            {categoryOptions.map(([key, value]) => (
              <option key={key} value={key}>{pick(value, lang)}</option>
            ))}
          </Select>
        </Field>
      </div>
      <div className="resource-form-row">
        <Field label={t("Nombre en español")} htmlFor="resource-name-es" error={errors.nameEs} required={t("Obligatorio")}>
          <Input id="resource-name-es" value={form.nameEs} onChange={(event) => update("nameEs", event.target.value)} />
        </Field>
        <Field label={t("Nombre en inglés")} htmlFor="resource-name-en" error={errors.nameEn} required={t("Obligatorio")}>
          <Input id="resource-name-en" value={form.nameEn} onChange={(event) => update("nameEn", event.target.value)} />
        </Field>
      </div>
      <Field label={t("Descripción en español")} htmlFor="resource-desc-es" error={errors.descriptionEs} required={t("Obligatorio")}>
        <textarea id="resource-desc-es" className="input textarea" rows={3} value={form.descriptionEs} onChange={(event) => update("descriptionEs", event.target.value)} />
      </Field>
      <Field label={t("Descripción en inglés")} htmlFor="resource-desc-en">
        <textarea id="resource-desc-en" className="input textarea" rows={2} value={form.descriptionEn} onChange={(event) => update("descriptionEn", event.target.value)} />
      </Field>
      <div className="resource-form-row">
        {kind === "equipment" ? (
          <Field label={t("Cantidad de unidades")} htmlFor="resource-units">
            <Input id="resource-units" type="number" min="1" max="99" value={form.units} onChange={(event) => update("units", event.target.value)} />
          </Field>
        ) : (
          <>
            <Field label={t("Capacidad (personas)")} htmlFor="resource-capacity">
              <Input id="resource-capacity" type="number" min="1" max="200" value={form.capacity} onChange={(event) => update("capacity", event.target.value)} />
            </Field>
            <Field label={t("Ubicación física")} htmlFor="resource-location">
              <Input id="resource-location" value={form.location} onChange={(event) => update("location", event.target.value)} />
            </Field>
          </>
        )}
      </div>
      <div className="resource-form-checks">
        <label className="checkbox-label">
          <input type="checkbox" checked={form.soloProfesores} onChange={(event) => update("soloProfesores", event.target.checked)} />
          <span>{t("Solo profesores")}</span>
        </label>
        <label className="checkbox-label">
          <input type="checkbox" checked={form.extendedHours} onChange={(event) => update("extendedHours", event.target.checked)} />
          <span>{t("Horario extendido hasta las 04:00")}</span>
        </label>
      </div>
    </div>
  );
}
