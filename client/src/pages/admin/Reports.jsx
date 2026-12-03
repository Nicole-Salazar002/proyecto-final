import React, { useMemo } from "react";
import { useStore } from "../../lib/store";
import { useI18n } from "../../lib/useI18n";
import { CATEGORIES, pick } from "../../data/catalog";
import { formatDateTime } from "../../lib/dates";
import Icon from "../../components/Icon";
import { Badge, Button, InfoCallout, useToast } from "../../components/ui";

const STATUS_LABELS = {
  pending: "Pendiente de aprobación",
  approved: "Aprobada",
  in_progress: "En curso",
  returned: "Devuelta",
  rejected: "Rechazada",
  cancelled: "Cancelada",
};

function downloadCsv(filename, rows) {
  const csv = rows
    .map((row) =>
      row
        .map((cell) => {
          const value = String(cell ?? "");
          return /[",;\n]/.test(value) ? `"${value.replace(/"/g, '""')}"` : value;
        })
        .join(";")
    )
    .join("\r\n");
  const blob = new Blob([`\uFEFF${csv}`], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

export default function AdminReports() {
  const { state } = useStore();
  const { t, lang } = useI18n();
  const { toast } = useToast();

  const metrics = useMemo(() => {
    const orders = state.orders;
    const total = orders.length;
    const decided = orders.filter((order) => order.status !== "pending");
    const approved = orders.filter((order) => ["approved", "in_progress", "returned"].includes(order.status));
    const returned = orders.filter((order) => order.status === "returned");
    const incidents = state.users.reduce((sum, user) => sum + user.incidents.length, 0);
    return {
      total,
      decided: decided.length,
      approved: approved.length,
      returned: returned.length,
      incidents,
      approvalRate: decided.length ? Math.round((approved.length / decided.length) * 100) : 0,
      returnRate: approved.length ? Math.round((returned.length / approved.length) * 100) : 0,
    };
  }, [state.orders, state.users]);

  const categoryUsage = useMemo(() => {
    const counts = {};
    for (const order of state.orders) {
      for (const item of order.items) {
        const resource = state.resources.find((candidate) => candidate.id === item.resourceId);
        const key = resource?.categoryKey || "otros";
        counts[key] = (counts[key] || 0) + 1;
      }
    }
    return Object.entries(counts)
      .map(([key, value]) => ({
        key,
        label: CATEGORIES[key] ? pick(CATEGORIES[key], lang) : key,
        value,
      }))
      .sort((a, b) => b.value - a.value);
  }, [state.orders, state.resources, lang]);

  const topResources = useMemo(() => {
    const counts = new Map();
    for (const order of state.orders) {
      for (const item of order.items) {
        const current = counts.get(item.resourceId) || { resourceId: item.resourceId, name: item.name, count: 0, units: new Set() };
        current.count += 1;
        current.units.add(item.unitId);
        counts.set(item.resourceId, current);
      }
    }
    return Array.from(counts.values())
      .map((entry) => ({ ...entry, units: entry.units.size }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 8);
  }, [state.orders]);

  const statusCounts = useMemo(() => {
    return Object.keys(STATUS_LABELS).map((status) => ({
      status,
      count: state.orders.filter((order) => order.status === status).length,
    }));
  }, [state.orders]);

  const maxCategory = Math.max(1, ...categoryUsage.map((entry) => entry.value));
  const maxStatus = Math.max(1, ...statusCounts.map((entry) => entry.count));
  const recentEmails = state.emails.slice(0, 5);

  function exportCsv() {
    const rows = [
      [t("COCOA Reserva · Reporte de demostración"), ""],
      [t("Generado"), formatDateTime(new Date(), lang)],
      [t("Total de órdenes"), metrics.total],
      [t("Tasa de aprobación"), `${metrics.approvalRate}%`],
      [t("Tasa de devolución"), `${metrics.returnRate}%`],
      [t("Incidentes registrados"), metrics.incidents],
      [],
      [
        t("Código"),
        t("Solicitante"),
        t("Estado"),
        t("Fecha de retiro"),
        t("Hora de retiro"),
        t("Fecha de devolución"),
        t("Hora de devolución"),
        t("Ítems"),
        t("Notas"),
      ],
      ...state.orders.map((order) => {
        const user = state.users.find((candidate) => candidate.id === order.userId);
        return [
          order.id,
          user?.name || "",
          t(STATUS_LABELS[order.status] || order.status),
          order.fromDate,
          order.fromTime,
          order.toDate,
          order.toTime,
          order.items.map((item) => `${pick(item.name, lang)} ${item.unitLabel}`).join(" | "),
          order.note || "",
        ];
      }),
    ];
    downloadCsv(`cocoa-reserva-reporte-${new Date().toISOString().slice(0, 10)}.csv`, rows);
    toast(t("CSV descargado."));
  }

  return (
    <div className="admin-page">
      <div className="admin-page-heading">
        <div>
          <p className="eyebrow">{t("Panel administrativo")}</p>
          <h1>{t("Reportes")}</h1>
          <p className="section-subtitle">{t("Vista previa de uso semestral. La exportación Excel estará en la entrega final.")}</p>
        </div>
        <div className="heading-actions">
          <Badge tone="warning" icon="clock">{t("Entrega final")}</Badge>
          <Button variant="secondary" icon="download" onClick={exportCsv}>{t("Exportar CSV de demostración")}</Button>
        </div>
      </div>

      <InfoCallout tone="neutral" icon="info" className="report-scope-note">
        {t("El archivo .xlsx oficial se habilitará en la entrega final.")} {t("Los datos corresponden al prototipo y se guardan en este navegador.")}
      </InfoCallout>

      <div className="report-kpis">
        <div className="report-kpi">
          <span className="report-kpi-icon"><Icon name="clipboard" size={20} /></span>
          <span>{t("Total de órdenes")}</span>
          <strong>{metrics.total}</strong>
        </div>
        <div className="report-kpi">
          <span className="report-kpi-icon is-success"><Icon name="checkCircle" size={20} /></span>
          <span>{t("Tasa de aprobación")}</span>
          <strong>{metrics.approvalRate}%</strong>
        </div>
        <div className="report-kpi">
          <span className="report-kpi-icon is-info"><Icon name="box" size={20} /></span>
          <span>{t("Tasa de devolución")}</span>
          <strong>{metrics.returnRate}%</strong>
        </div>
        <div className="report-kpi">
          <span className="report-kpi-icon is-danger"><Icon name="alert" size={20} /></span>
          <span>{t("Incidentes registrados")}</span>
          <strong>{metrics.incidents}</strong>
        </div>
      </div>

      <div className="report-grid">
        <section className="admin-card report-card">
          <div className="admin-card-head">
            <div>
              <h2>{t("Ocupación por categoría")}</h2>
              <p>{t("Ítems solicitados por categoría en todo el historial.")}</p>
            </div>
          </div>
          {categoryUsage.length ? (
            <div className="bar-chart">
              {categoryUsage.map((entry) => (
                <div className="bar-row" key={entry.key}>
                  <span className="bar-label">{entry.label}</span>
                  <div className="bar-track">
                    <span style={{ width: `${Math.max(6, (entry.value / maxCategory) * 100)}%` }} />
                  </div>
                  <strong className="mono">{entry.value}</strong>
                </div>
              ))}
            </div>
          ) : (
            <p className="muted">{t("Todavía no hay datos suficientes.")}</p>
          )}
        </section>

        <section className="admin-card report-card">
          <div className="admin-card-head">
            <div>
              <h2>{t("Solicitudes por estado")}</h2>
              <p>{t("Distribución actual de las órdenes del prototipo.")}</p>
            </div>
          </div>
          <div className="status-chart">
            {statusCounts.map((entry) => (
              <div className="status-row" key={entry.status}>
                <span>{t(STATUS_LABELS[entry.status])}</span>
                <div className="bar-track">
                  <span className={`status-bar status-${entry.status}`} style={{ width: `${Math.max(4, (entry.count / maxStatus) * 100)}%` }} />
                </div>
                <strong className="mono">{entry.count}</strong>
              </div>
            ))}
          </div>
        </section>

        <section className="admin-card report-card">
          <div className="admin-card-head">
            <div>
              <h2>{t("Recursos más solicitados")}</h2>
              <p>{t("Modelos con más ítems dentro de las órdenes.")}</p>
            </div>
          </div>
          {topResources.length ? (
            <ol className="top-resource-list">
              {topResources.map((entry, index) => (
                <li key={entry.resourceId}>
                  <span className="top-rank mono">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <strong>{pick(entry.name, lang)}</strong>
                    <span>
                      {t(entry.count === 1 ? "{n} ítem" : "{n} ítems", { n: entry.count })} ·{" "}
                      {t(entry.units === 1 ? "{n} unidad" : "{n} unidades", { n: entry.units })}
                    </span>
                  </div>
                  <span className="top-bar"><span style={{ width: `${Math.max(10, (entry.count / topResources[0].count) * 100)}%` }} /></span>
                </li>
              ))}
            </ol>
          ) : (
            <p className="muted">{t("Todavía no hay datos suficientes.")}</p>
          )}
        </section>

        <section className="admin-card report-card">
          <div className="admin-card-head">
            <div>
              <h2>{t("Correos simulados")}</h2>
              <p>{t("Los correos son simulados y quedan registrados en el panel.")}</p>
            </div>
          </div>
          {recentEmails.length ? (
            <ul className="email-list">
              {recentEmails.map((email) => (
                <li key={email.id}>
                  <span className="email-icon"><Icon name="mail" size={17} /></span>
                  <div>
                    <strong>{email.subject}</strong>
                    <span>{email.to} · {formatDateTime(email.at, lang)}</span>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="muted">{t("No se han enviado correos.")}</p>
          )}
        </section>
      </div>

      <section className="admin-card report-table-card">
        <div className="admin-card-head">
          <div>
            <h2>{t("Resumen de órdenes")}</h2>
            <p>{t("Datos de demostración exportables en CSV.")}</p>
          </div>
          <Button variant="ghost" size="sm" icon="download" onClick={exportCsv}>{t("Exportar")}</Button>
        </div>
        <div className="admin-table-wrap">
          <table className="admin-table">
            <caption className="sr-only">{t("Resumen de órdenes")}</caption>
            <thead>
              <tr>
                <th scope="col">{t("Código")}</th>
                <th scope="col">{t("Solicitante")}</th>
                <th scope="col">{t("Estado")}</th>
                <th scope="col">{t("Ítems")}</th>
                <th scope="col">{t("Creada")}</th>
              </tr>
            </thead>
            <tbody>
              {state.orders.slice(0, 10).map((order) => {
                const user = state.users.find((candidate) => candidate.id === order.userId);
                return (
                  <tr key={order.id}>
                    <td data-label={t("Código")}><span className="mono">{order.id}</span></td>
                    <td data-label={t("Solicitante")}>{user?.name || "—"}</td>
                    <td data-label={t("Estado")}>{t(STATUS_LABELS[order.status] || order.status)}</td>
                    <td data-label={t("Ítems")}><span className="mono">{order.items.length}</span></td>
                    <td data-label={t("Creada")}>{formatDateTime(order.createdAt, lang)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
