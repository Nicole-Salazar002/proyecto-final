import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../lib/store";
import { useI18n } from "../lib/useI18n";
import { CATEGORIES, pick } from "../data/catalog";
import { formatDate, formatTimeRange, validateRange } from "../lib/dates";
import { getResourceAvailability, isFacultyOnlyResource } from "../lib/availability";
import Icon from "../components/Icon";
import {
  Badge,
  Button,
  EmptyState,
  Field,
  IconButton,
  InfoCallout,
  Input,
  Modal,
  ResourceImage,
  Select,
  Stepper,
  useToast,
} from "../components/ui";

const SORT_OPTIONS = [
  { value: "availability", label: "Disponibilidad" },
  { value: "name", label: "Nombre" },
  { value: "popular", label: "Recomendados" },
];

function CategoryIcon({ resource }) {
  const map = {
    camaras: "camera",
    grabadoras: "recorder",
    microfonos: "mic",
    tripodes: "tripod",
    luces: "light",
    monitores: "monitor",
    vr: "vr",
    espacios: "space",
  };
  return <Icon name={map[resource.categoryKey] || "box"} size={18} />;
}

function AvailabilityPill({ available, total, t }) {
  if (available > 0) {
    return (
      <span className="availability-pill is-available">
        <span className="status-dot" />
        {t("{n} de {total} disponibles", { n: available, total })}
      </span>
    );
  }
  return (
    <span className="availability-pill is-unavailable">
      <span className="status-dot" />
      {t("No disponible")}
    </span>
  );
}

export default function Catalog() {
  const { state, currentUser, addToCart } = useStore();
  const { t, lang } = useI18n();
  const { toast } = useToast();
  const navigate = useNavigate();
  const rangeValidation = validateRange(state.draftRange, lang);
  const range = rangeValidation.valid ? rangeValidation : null;

  const [typeFilter, setTypeFilter] = useState(state.draftRange.type || "all");
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [showMaintenance, setShowMaintenance] = useState(true);
  const [sort, setSort] = useState("availability");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [selectedResource, setSelectedResource] = useState(null);
  const [selectedUnitId, setSelectedUnitId] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 260);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    setTypeFilter(state.draftRange.type || "all");
  }, [state.draftRange.type]);

  const resourcesWithAvailability = useMemo(() => {
    return state.resources.map((resource) => {
      const availability = range
        ? getResourceAvailability(resource, range, state.orders)
        : { units: [], available: [], total: resource.units.length, availableCount: 0 };
      return { resource, availability };
    });
  }, [state.resources, state.orders, range]);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    const list = resourcesWithAvailability.filter(({ resource, availability }) => {
      if (typeFilter !== "all" && resource.kind !== typeFilter) return false;
      if (category !== "all" && resource.categoryKey !== category) return false;
      if (term) {
        const haystack = [
          resource.name.es,
          resource.name.en,
          resource.description.es,
          resource.description.en,
          resource.category.es,
          resource.category.en,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(term)) return false;
      }
      if (onlyAvailable && availability.availableCount === 0) return false;
      if (!showMaintenance) {
        const visibleUnits = availability.units.filter((unit) => unit.status !== "maintenance");
        if (!visibleUnits.length) return false;
      }
      return true;
    });
    return list.sort((a, b) => {
      if (sort === "name") {
        return pick(a.resource.name, lang).localeCompare(pick(b.resource.name, lang));
      }
      if (sort === "popular") {
        return Number(b.resource.popular) - Number(a.resource.popular);
      }
      const diff = b.availability.availableCount - a.availability.availableCount;
      if (diff !== 0) return diff;
      return pick(a.resource.name, lang).localeCompare(pick(b.resource.name, lang));
    });
  }, [resourcesWithAvailability, typeFilter, category, search, onlyAvailable, showMaintenance, sort, lang]);

  const categories = useMemo(() => {
    const keys = new Set(state.resources.filter((resource) => typeFilter === "all" || resource.kind === typeFilter).map((resource) => resource.categoryKey));
    return Array.from(keys);
  }, [state.resources, typeFilter]);

  const selectedAvailability = selectedResource
    ? getResourceAvailability(selectedResource, range, state.orders)
    : null;

  function openResource(resource) {
    setSelectedResource(resource);
    const availability = getResourceAvailability(resource, range, state.orders);
    const first = availability.available[0];
    setSelectedUnitId(first?.id || "");
  }

  function closeResource() {
    setSelectedResource(null);
    setSelectedUnitId("");
  }

  function handleAdd() {
    if (!selectedResource) return;
    if (!selectedUnitId) {
      toast(t("Selecciona una unidad."), "error");
      return;
    }
    if (isFacultyOnlyResource(selectedResource, currentUser)) {
      toast(t("Disponible solo para profesores."), "error");
      return;
    }
    const result = addToCart(selectedResource.id, selectedUnitId);
    if (!result.ok) {
      if (result.error === "duplicate") toast(t("Ya agregaste esa unidad al carrito."), "info");
      else if (result.error === "reserved") toast(t("Esta unidad ya está reservada en ese horario. Elige otra."), "error");
      else if (result.error === "maintenance") toast(t("Esta unidad está en mantenimiento y no se puede reservar."), "error");
      else toast(t("Esa unidad ya no está disponible para el rango. Elige otra."), "error");
      return;
    }
    toast(t("Agregado al carrito"));
    closeResource();
  }

  function clearFilters() {
    setCategory("all");
    setSearch("");
    setOnlyAvailable(false);
    setShowMaintenance(true);
    setSort("availability");
  }

  const activeFilterCount = [category !== "all", search, onlyAvailable, !showMaintenance].filter(Boolean).length;

  if (!range) {
    return (
      <div className="page narrow-page">
        <EmptyState
          icon="calendar"
          title={t("Revisa las fechas y horas.")}
          text={t("Selecciona un horario válido antes de continuar.")}
          action={<Button onClick={() => navigate("/reservar")}>{t("Editar fechas")}</Button>}
        />
      </div>
    );
  }

  return (
    <div className="page page-catalog">
      <button type="button" className="back-link" onClick={() => navigate("/reservar")}>
        <Icon name="arrowLeft" size={17} />
        {t("Editar fechas")}
      </button>
      <Stepper step={2} />
      <div className="catalog-head">
        <div>
          <h1>{t("Recursos disponibles")}</h1>
          <p className="section-subtitle">
            {t("Disponibilidad calculada para el rango seleccionado.")}
          </p>
        </div>
        <div className="range-card">
          <div className="range-card-icon"><Icon name="calendar" size={19} /></div>
          <div>
            <strong>{t("Horario")}</strong>
            <span>{formatTimeRange(state.draftRange.fromDate, state.draftRange.fromTime, state.draftRange.toDate, state.draftRange.toTime, lang)}</span>
          </div>
          <Button variant="ghost" size="sm" onClick={() => navigate("/reservar")}>{t("Cambiar")}</Button>
        </div>
      </div>

      <div className="catalog-layout">
        <aside className={`filter-panel ${filtersOpen ? "is-open" : ""}`}>
          <div className="filter-panel-head">
            <h2>{t("Filtrar resultados")}</h2>
            <IconButton label={t("Cerrar")} icon="x" className="filter-close" onClick={() => setFiltersOpen(false)} />
          </div>
          <div className="filter-group">
            <span className="filter-label">{t("Tipo de recurso")}</span>
            <div className="filter-type-list">
              {[
                { value: "all", label: "Todos", icon: "grid" },
                { value: "equipment", label: "Equipos", icon: "box" },
                { value: "space", label: "Espacios", icon: "space" },
              ].map((item) => (
                <button
                  key={item.value}
                  type="button"
                  className={`filter-type ${typeFilter === item.value ? "is-active" : ""}`}
                  onClick={() => setTypeFilter(item.value)}
                >
                  <Icon name={item.icon} size={17} />
                  {t(item.label)}
                </button>
              ))}
            </div>
          </div>
          <div className="filter-group">
            <label className="filter-label" htmlFor="catalog-category">{t("Categoría")}</label>
            <Select id="catalog-category" value={category} onChange={(event) => setCategory(event.target.value)}>
              <option value="all">{t("Todas las categorías")}</option>
              {categories.map((key) => (
                <option key={key} value={key}>{pick(CATEGORIES[key], lang)}</option>
              ))}
            </Select>
          </div>
          <div className="filter-group">
            <label className="checkbox-label">
              <input type="checkbox" checked={onlyAvailable} onChange={(event) => setOnlyAvailable(event.target.checked)} />
              <span>{t("Solo disponibles")}</span>
            </label>
            <label className="checkbox-label">
              <input type="checkbox" checked={showMaintenance} onChange={(event) => setShowMaintenance(event.target.checked)} />
              <span>{t("Mostrar en mantenimiento")}</span>
            </label>
          </div>
          <div className="filter-group">
            <label className="filter-label" htmlFor="catalog-sort">{t("Ordenar")}</label>
            <Select id="catalog-sort" value={sort} onChange={(event) => setSort(event.target.value)}>
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>{t(option.label)}</option>
              ))}
            </Select>
          </div>
          <button type="button" className="filter-clear" onClick={clearFilters}>
            {t("Limpiar filtros")}
          </button>
          <div className="filter-note">
            <Icon name="info" size={16} />
            <p>{t("En mantenimiento es visible para estudiantes, pero no reservable.")}</p>
          </div>
        </aside>

        <section className="catalog-results">
          <div className="catalog-toolbar">
            <div className="catalog-search">
              <Icon name="search" size={18} />
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder={t("Buscar recurso")}
                aria-label={t("Buscar recurso")}
              />
            </div>
            <button type="button" className="filter-mobile-button" onClick={() => setFiltersOpen(true)}>
              <Icon name="filter" size={17} />
              {t("Filtros")}
              {activeFilterCount ? <span className="filter-count">{activeFilterCount}</span> : null}
            </button>
            <span className="results-count">{t("{n} resultados", { n: filtered.length })}</span>
          </div>

          <InfoCallout tone="neutral" icon="info" className="catalog-demo-note">
            {t("Catálogo ilustrativo. No representa inventario ni disponibilidad vigente.")}
          </InfoCallout>

          {loading ? (
            <div className="resource-grid" aria-busy="true">
              {Array.from({ length: 6 }).map((_, index) => (
                <div className="resource-card skeleton-card" key={index}>
                  <div className="skeleton skeleton-image" />
                  <div className="skeleton skeleton-line" />
                  <div className="skeleton skeleton-line short" />
                  <div className="skeleton skeleton-line" />
                </div>
              ))}
            </div>
          ) : filtered.length ? (
            <div className="resource-grid">
              {filtered.map(({ resource, availability }) => {
                const facultyBlocked = isFacultyOnlyResource(resource, currentUser);
                const allMaintenance = availability.availableCount === 0 && resource.units.every((unit) => unit.status === "maintenance");
                const disabled = facultyBlocked || availability.availableCount === 0;
                return (
                  <article className={`resource-card ${disabled ? "is-disabled" : ""}`} key={resource.id}>
                    <div className="resource-card-media">
                      <ResourceImage resource={resource} />
                      <div className="resource-card-badges">
                        {resource.popular ? <Badge tone="accent" icon="sparkles">{t("Recomendado")}</Badge> : null}
                        {resource.soloProfesores ? <Badge tone="dark" icon="shield">{t("Solo profesores")}</Badge> : null}
                        {resource.extendedHours ? <Badge tone="info" icon="clock">{t("Horario extendido")}</Badge> : null}
                      </div>
                    </div>
                    <div className="resource-card-body">
                      <div className="resource-card-kicker">
                        <span><CategoryIcon resource={resource} /> {pick(resource.category, lang)}</span>
                        {resource.kind === "space" && resource.capacity ? <span>{t("Capacidad {n} personas", { n: resource.capacity })}</span> : null}
                      </div>
                      <h2>{pick(resource.name, lang)}</h2>
                      <p className="resource-description">{pick(resource.description, lang)}</p>
                      <div className="resource-card-meta">
                        <AvailabilityPill available={availability.availableCount} total={availability.total} t={t} />
                        {allMaintenance ? <span className="meta-note">{t("En mantenimiento")}</span> : null}
                      </div>
                      <Button
                        variant={disabled ? "secondary" : "primary"}
                        onClick={() => openResource(resource)}
                        disabled={disabled}
                        className="resource-action"
                        iconRight={disabled ? undefined : "arrowRight"}
                      >
                        {facultyBlocked
                          ? t("Disponible solo para profesores.")
                          : allMaintenance
                            ? t("No disponible")
                            : resource.kind === "space"
                              ? t("Reservar espacio")
                              : t("Ver unidades")}
                      </Button>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <EmptyState
              icon="search"
              title={t("No hay recursos disponibles con esos filtros.")}
              text={t("Cambia las fechas o los filtros para ver otras opciones.")}
              action={<Button variant="secondary" onClick={clearFilters}>{t("Limpiar filtros")}</Button>}
            />
          )}
        </section>
      </div>

      {state.cart.items.length ? (
        <div className="cart-float">
          <div>
            <span className="cart-float-count">{state.cart.items.length}</span>
            <span>{t(state.cart.items.length === 1 ? "{n} ítem" : "{n} ítems", { n: state.cart.items.length })}</span>
          </div>
          <Button size="sm" icon="cart" onClick={() => navigate("/carrito")}>{t("Ver carrito")}</Button>
        </div>
      ) : null}

      <Modal
        open={Boolean(selectedResource)}
        onClose={closeResource}
        title={selectedResource ? pick(selectedResource.name, lang) : ""}
        description={selectedResource ? pick(selectedResource.description, lang) : ""}
        size="lg"
        footer={
          <>
            <Button variant="secondary" onClick={closeResource}>{t("Cerrar")}</Button>
            <Button
              onClick={handleAdd}
              disabled={!selectedUnitId || (selectedResource ? isFacultyOnlyResource(selectedResource, currentUser) : true)}
              icon="cart"
            >
              {t("Agregar al carrito")}
            </Button>
          </>
        }
      >
        {selectedResource ? (
          <div className="resource-modal">
            <div className="resource-modal-top">
              <ResourceImage resource={selectedResource} className="resource-modal-image" />
              <div className="resource-modal-facts">
                <Badge tone="neutral" icon={<CategoryIcon resource={selectedResource} />}>{pick(selectedResource.category, lang)}</Badge>
                {selectedResource.soloProfesores ? <Badge tone="dark" icon="shield">{t("Solo profesores")}</Badge> : null}
                {selectedResource.kind === "space" ? (
                  <>
                    <span><Icon name="users" size={16} /> {t("Capacidad {n} personas", { n: selectedResource.capacity })}</span>
                    <span><Icon name="mapPin" size={16} /> {selectedResource.location}</span>
                  </>
                ) : (
                  <span><Icon name="box" size={16} /> {t("{n} de {total} disponibles", { n: selectedAvailability?.availableCount || 0, total: selectedAvailability?.total || 0 })}</span>
                )}
                <span><Icon name="calendar" size={16} /> {formatTimeRange(state.draftRange.fromDate, state.draftRange.fromTime, state.draftRange.toDate, state.draftRange.toTime, lang)}</span>
              </div>
            </div>

            {selectedResource.kind === "equipment" ? (
              <div className="unit-section">
                <div className="unit-section-head">
                  <h3>{t("Selecciona una unidad")}</h3>
                  <p>{t("Solo se muestran las unidades libres para el rango consultado.")}</p>
                </div>
                <div className="unit-grid" role="group" aria-label={t("Unidades")}>
                  {selectedAvailability?.units.map((unit) => {
                    const selected = selectedUnitId === unit.id;
                    const available = unit.availability.available;
                    const reason = unit.availability.reason;
                    return (
                      <button
                        key={unit.id}
                        type="button"
                        className={`unit-chip ${selected ? "is-selected" : ""} ${!available ? "is-unavailable" : ""}`}
                        disabled={!available}
                        aria-pressed={selected}
                        onClick={() => setSelectedUnitId(unit.id)}
                      >
                        <span className="unit-label">{unit.label}</span>
                        <span className="unit-state">
                          {available
                            ? t("Disponible")
                            : reason === "maintenance"
                              ? t("En mantenimiento")
                              : t("Ocupada en este horario")}
                        </span>
                        {selected ? <Icon name="check" size={16} className="unit-check" /> : null}
                      </button>
                    );
                  })}
                </div>
                {!selectedAvailability?.availableCount ? (
                  <InfoCallout tone="warning" icon="alert">
                    {t("No hay unidades libres para este rango.")}
                  </InfoCallout>
                ) : null}
              </div>
            ) : (
              <div className="space-booking-note">
                <InfoCallout tone="info" icon="info">
                  {selectedResource.soloProfesores
                    ? t("Disponible solo para profesores.")
                    : t("Disponible para estudiantes y profesores.")}
                </InfoCallout>
                <div className="space-facts">
                  <div><span>{t("Capacidad")}</span><strong>{selectedResource.capacity} {t("personas")}</strong></div>
                  <div><span>{t("Ubicación")}</span><strong>{selectedResource.location}</strong></div>
                  <div><span>{t("Horario")}</span><strong>{formatDate(state.draftRange.fromDate, lang)}</strong></div>
                </div>
              </div>
            )}

            <div className="resource-modal-note">
              <Icon name="shield" size={17} />
              <p>{t("La solicitud queda Pendiente de aprobación. No retires los equipos sin la aprobación.")}</p>
            </div>
          </div>
        ) : null}
      </Modal>
    </div>
  );
}
