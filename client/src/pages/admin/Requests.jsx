import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../../lib/store";
import { useI18n } from "../../lib/useI18n";
import { pick } from "../../data/catalog";
import { formatTimeRange } from "../../lib/dates";
import Icon from "../../components/Icon";
import { Avatar, Button, EmptyState, SearchInput, StatusBadge, Tabs } from "../../components/ui";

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

export default function AdminRequests() {
  const { state } = useStore();
  const { t, lang } = useI18n();
  const navigate = useNavigate();
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const orders = useMemo(() => {
    const term = search.trim().toLowerCase();
    return state.orders
      .filter((order) => matchesFilter(order, filter))
      .filter((order) => {
        if (!term) return true;
        const user = state.users.find((candidate) => candidate.id === order.userId);
        return `${order.id} ${user?.name || ""} ${user?.email || ""}`.toLowerCase().includes(term);
      })
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [state.orders, state.users, filter, search]);

  const counts = {
    all: state.orders.length,
    pending: state.orders.filter((order) => order.status === "pending").length,
    active: state.orders.filter((order) => ["approved", "in_progress"].includes(order.status)).length,
    history: state.orders.filter((order) => ["returned", "rejected", "cancelled"].includes(order.status)).length,
  };

  return (
    <div className="admin-page">
      <div className="admin-page-heading">
        <div>
          <p className="eyebrow">{t("Panel administrativo")}</p>
          <h1>{t("Solicitudes")}</h1>
          <p className="section-subtitle">{t("Revisa, edita y decide sobre las órdenes completas.")}</p>
        </div>
        <Button variant="secondary" icon="refresh" onClick={() => setSearch("")}>{t("Limpiar filtros")}</Button>
      </div>

      <div className="admin-toolbar">
        <Tabs
          items={FILTERS.map((item) => ({ ...item, label: t(item.label), count: counts[item.value] }))}
          value={filter}
          onChange={setFilter}
        />
        <SearchInput value={search} onChange={setSearch} placeholder={t("Solicitante o código")} />
      </div>

      {orders.length ? (
        <div className="admin-card admin-table-card">
          <div className="admin-table-wrap">
            <table className="admin-table">
              <caption className="sr-only">{t("Solicitudes")}</caption>
              <thead>
                <tr>
                  <th scope="col">{t("Solicitante")}</th>
                  <th scope="col">{t("Ítems")}</th>
                  <th scope="col">{t("Horario")}</th>
                  <th scope="col">{t("Estado")}</th>
                  <th scope="col">{t("Acciones")}</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => {
                  const user = state.users.find((candidate) => candidate.id === order.userId);
                  return (
                    <tr key={order.id}>
                      <td data-label={t("Solicitante")}>
                        <div className="table-user">
                          <Avatar name={user?.name || ""} size="sm" />
                          <div>
                            <strong>{user?.name}</strong>
                            <span className="mono">{order.id}</span>
                          </div>
                        </div>
                      </td>
                      <td data-label={t("Ítems")}>
                        <div className="table-items">
                          <strong>{order.items.length} {order.items.length === 1 ? t("ítem") : t("ítems")}</strong>
                          <span>{order.items.slice(0, 2).map((item) => pick(item.name, lang)).join(" · ")}{order.items.length > 2 ? "…" : ""}</span>
                        </div>
                      </td>
                      <td data-label={t("Horario")}>
                        <span className="table-range">{formatTimeRange(order.fromDate, order.fromTime, order.toDate, order.toTime, lang)}</span>
                      </td>
                      <td data-label={t("Estado")}>
                        <StatusBadge
                          status={order.status}
                          label={order.status === "pending" ? t("Pendiente") : undefined}
                        />
                      </td>
                      <td data-label={t("Acciones")}>
                        <Button size="sm" variant="secondary" onClick={() => navigate(`/admin/solicitudes/${order.id}`)}>
                          {t("Revisar")}
                          <Icon name="chevronRight" size={15} />
                        </Button>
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
          icon="search"
          title={t("No hay solicitudes con esos filtros.")}
          action={<Button variant="secondary" onClick={() => { setFilter("all"); setSearch(""); }}>{t("Limpiar filtros")}</Button>}
        />
      )}
    </div>
  );
}
