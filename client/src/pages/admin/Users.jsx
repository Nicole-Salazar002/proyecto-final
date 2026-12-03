import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../../lib/store";
import { useI18n } from "../../lib/useI18n";
import { addDaysISO, formatDateTime, formatTimeRange, todayISO } from "../../lib/dates";
import Icon from "../../components/Icon";
import {
  Avatar,
  Badge,
  Button,
  ConfirmDialog,
  EmptyState,
  Field,
  IconButton,
  Input,
  Modal,
  ReliabilityBar,
  SearchInput,
  Select,
  StatusBadge,
  Tabs,
  useToast,
} from "../../components/ui";

const ROLE_LABELS = { student: "Estudiante", professor: "Profesor", admin: "Administrador" };
const INCIDENT_LABELS = { retraso: "Retraso", danio: "Daño", extraviado: "Extravío" };

function emptyUserForm(role = "student") {
  return {
    name: "",
    email: "",
    role,
    semester: 1,
    subjects: "",
    usageLevel: "Medio",
  };
}

export default function AdminUsers() {
  const {
    state,
    currentUser,
    addUser,
    updateUser,
    addIncident,
    blockUser,
    unblockUser,
  } = useStore();
  const { t, lang } = useI18n();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const [formOpen, setFormOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [form, setForm] = useState(emptyUserForm());
  const [formErrors, setFormErrors] = useState({});
  const [blockTarget, setBlockTarget] = useState(null);
  const [incidentOpen, setIncidentOpen] = useState(false);
  const [incident, setIncident] = useState({ type: "retraso", note: "", points: 10 });
  const [incidentError, setIncidentError] = useState("");

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return state.users
      .filter((user) => (filter === "all" ? true : user.role === filter))
      .filter((user) => {
        if (!term) return true;
        return `${user.name} ${user.email}`.toLowerCase().includes(term);
      })
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [state.users, filter, search]);

  const counts = {
    all: state.users.length,
    student: state.users.filter((user) => user.role === "student").length,
    professor: state.users.filter((user) => user.role === "professor").length,
    admin: state.users.filter((user) => user.role === "admin").length,
  };

  const selectedUser = selected
    ? state.users.find((user) => user.id === selected.id) || selected
    : null;

  const selectedOrders = selectedUser
    ? state.orders
        .filter((order) => order.userId === selectedUser.id)
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    : [];

  function openCreate() {
    setEditingUser(null);
    setForm(emptyUserForm());
    setFormErrors({});
    setFormOpen(true);
  }

  function openEdit(user) {
    setEditingUser(user);
    setForm({
      name: user.name,
      email: user.email,
      role: user.role,
      semester: user.semester || 1,
      subjects: (user.subjects || []).join(", "),
      usageLevel: user.usageLevel || "Medio",
    });
    setFormErrors({});
    setFormOpen(true);
  }

  function validateForm() {
    const errors = {};
    if (!form.name.trim()) errors.name = t("El nombre es obligatorio.");
    if (!form.email.trim()) errors.email = t("El correo es obligatorio.");
    else if (!/^[^@\s]+@(estud\.usfq\.edu\.ec|usfq\.edu\.ec)$/i.test(form.email.trim())) {
      errors.email = t("Usa un correo @estud.usfq.edu.ec o @usfq.edu.ec.");
    }
    if (form.role === "student") {
      const semester = Number(form.semester);
      if (!Number.isFinite(semester) || semester < 1 || semester > 12) {
        errors.semester = t("El semestre debe ser un número entre 1 y 12.");
      }
    }
    setFormErrors(errors);
    return !Object.keys(errors).length;
  }

  function submitForm() {
    if (!validateForm()) return;
    const payload = {
      name: form.name.trim(),
      email: form.email.trim().toLowerCase(),
      role: form.role,
      semester: form.role === "student" ? Number(form.semester) : null,
      subjects: form.role === "admin" ? [] : form.subjects.split(",").map((item) => item.trim()).filter(Boolean),
      usageLevel: form.usageLevel,
    };
    if (editingUser) {
      const result = updateUser(editingUser.id, payload);
      if (!result.ok) {
        if (result.error === "duplicate") setFormErrors({ email: t("Correo ya registrado.") });
        else setFormErrors({ email: t("Usa un correo @estud.usfq.edu.ec o @usfq.edu.ec.") });
        return;
      }
      toast(t("Usuario actualizado."));
    } else {
      const result = addUser(payload);
      if (!result.ok) {
        if (result.error === "duplicate") setFormErrors({ email: t("Correo ya registrado.") });
        else if (result.error === "name") setFormErrors({ name: t("El nombre es obligatorio.") });
        else setFormErrors({ email: t("Usa un correo @estud.usfq.edu.ec o @usfq.edu.ec.") });
        return;
      }
      toast(t("Usuario creado."));
    }
    setFormOpen(false);
  }

  function confirmBlock() {
    if (!blockTarget) return;
    const result = blockUser(blockTarget.id, 14);
    setBlockTarget(null);
    if (!result.ok) {
      if (result.error === "admin") toast(t("No puedes bloquear a un administrador."), "error");
      else toast(t("Ocurrió un error. Inténtalo de nuevo."), "error");
      return;
    }
    toast(t("Cuenta bloqueada por 2 semanas."));
  }

  function submitIncident() {
    if (!selectedUser) return;
    if (!incident.note.trim()) {
      setIncidentError(t("Este campo es obligatorio."));
      return;
    }
    addIncident(selectedUser.id, {
      type: incident.type,
      note: incident.note,
      points: Number(incident.points) || 10,
    });
    setIncidentOpen(false);
    setIncident({ type: "retraso", note: "", points: 10 });
    setIncidentError("");
    toast(t("Incidente registrado. La confiabilidad se actualizó."));
  }

  return (
    <div className="admin-page">
      <div className="admin-page-heading">
        <div>
          <p className="eyebrow">{t("Panel administrativo")}</p>
          <h1>{t("Usuarios")}</h1>
          <p className="section-subtitle">{t("Perfiles académicos, incidentes, confiabilidad y bloqueos.")}</p>
        </div>
        <Button icon="plus" onClick={openCreate}>{t("Agregar usuario")}</Button>
      </div>

      <div className="admin-toolbar">
        <Tabs
          items={[
            { value: "all", label: t("Todos"), count: counts.all },
            { value: "student", label: t("Estudiante"), count: counts.student },
            { value: "professor", label: t("Profesor"), count: counts.professor },
            { value: "admin", label: t("Administrador"), count: counts.admin },
          ]}
          value={filter}
          onChange={setFilter}
        />
        <SearchInput value={search} onChange={setSearch} placeholder={t("Nombre o correo")} />
      </div>

      {filtered.length ? (
        <div className="admin-card admin-table-card">
          <div className="admin-table-wrap">
            <table className="admin-table users-table">
              <caption className="sr-only">{t("Usuarios")}</caption>
              <thead>
                <tr>
                  <th scope="col">{t("Nombre")}</th>
                  <th scope="col">{t("Rol")}</th>
                  <th scope="col">{t("Confiabilidad")}</th>
                  <th scope="col">{t("Estado")}</th>
                  <th scope="col">{t("Acciones")}</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((user) => {
                  const blocked = user.blockedUntil && user.blockedUntil >= new Date().toISOString().slice(0, 10);
                  return (
                    <tr key={user.id}>
                      <td data-label={t("Nombre")}>
                        <div className="table-user">
                          <Avatar name={user.name} size="sm" />
                          <div>
                            <strong>{user.name}</strong>
                            <span>
                              {user.email}
                              {user.role === "student" && user.semester ? ` · ${t("Sem.")} ${user.semester}` : ""}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td data-label={t("Rol")}>
                        <Badge tone={user.role === "admin" ? "dark" : user.role === "professor" ? "info" : "neutral"}>
                          {t(ROLE_LABELS[user.role])}
                        </Badge>
                      </td>
                      <td data-label={t("Confiabilidad")}>
                        <ReliabilityBar value={user.reliability} />
                      </td>
                      <td data-label={t("Estado")}>
                        {blocked ? (
                          <Badge tone="danger" icon="lock">{t("Bloqueada")}</Badge>
                        ) : (
                          <Badge tone="success" icon="checkCircle">{t("Activa")}</Badge>
                        )}
                      </td>
                      <td data-label={t("Acciones")}>
                        <div className="table-actions">
                          <Button size="sm" variant="secondary" onClick={() => setSelected(user)}>
                            {t("Ver detalle")}
                          </Button>
                          <IconButton label={t("Editar")} icon="edit" onClick={() => openEdit(user)} />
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
          icon="users"
          title={t("No hay usuarios con esos filtros.")}
          action={<Button variant="secondary" onClick={() => { setFilter("all"); setSearch(""); }}>{t("Limpiar filtros")}</Button>}
        />
      )}

      <Modal
        open={Boolean(selectedUser)}
        onClose={() => setSelected(null)}
        title={selectedUser?.name || ""}
        description={selectedUser?.email || ""}
        size="lg"
        footer={
          <>
            <Button variant="secondary" onClick={() => setSelected(null)}>{t("Cerrar")}</Button>
            {selectedUser ? (
              <Button variant="secondary" icon="edit" onClick={() => openEdit(selectedUser)}>{t("Editar usuario")}</Button>
            ) : null}
          </>
        }
      >
        {selectedUser ? (
          <div className="user-detail">
            <div className="user-detail-top">
              <Avatar name={selectedUser.name} size="lg" />
              <div className="user-detail-id">
                <Badge tone={selectedUser.role === "admin" ? "dark" : selectedUser.role === "professor" ? "info" : "neutral"}>
                  {t(ROLE_LABELS[selectedUser.role])}
                </Badge>
                <span>{t("Nivel de uso")}: <strong>{t(selectedUser.usageLevel || "—")}</strong></span>
                {selectedUser.role === "student" ? (
                  <span>{t("Semestre")}: <strong>{selectedUser.semester}</strong></span>
                ) : null}
              </div>
            </div>

            {selectedUser.role !== "admin" ? (
              <>
                <div className="user-detail-stats">
                  <div>
                    <span>{t("Confiabilidad")}</span>
                    <ReliabilityBar value={selectedUser.reliability} />
                  </div>
                  <div>
                    <span>{t("Incidentes")}</span>
                    <strong>{selectedUser.incidents.length}</strong>
                  </div>
                  <div>
                    <span>{t("Bloqueo")}</span>
                    {selectedUser.blockedUntil && selectedUser.blockedUntil >= new Date().toISOString().slice(0, 10) ? (
                      <strong className="text-danger">{t("Bloqueada hasta {date}", { date: selectedUser.blockedUntil })}</strong>
                    ) : (
                      <strong>{t("Sin bloqueo")}</strong>
                    )}
                  </div>
                </div>

                <div className="user-detail-actions">
                  <Button
                    variant="secondary"
                    size="sm"
                    icon="alert"
                    onClick={() => { setIncidentOpen(true); setIncidentError(""); }}
                  >
                    {t("Registrar incidente")}
                  </Button>
                  {selectedUser.blockedUntil && selectedUser.blockedUntil >= new Date().toISOString().slice(0, 10) ? (
                    <Button
                      variant="secondary"
                      size="sm"
                      icon="unlock"
                      onClick={() => {
                        unblockUser(selectedUser.id);
                        toast(t("Cuenta desbloqueada."));
                      }}
                    >
                      {t("Desbloquear")}
                    </Button>
                  ) : (
                    <Button
                      variant="danger"
                      size="sm"
                      icon="lock"
                      onClick={() => setBlockTarget(selectedUser)}
                    >
                      {t("Bloquear 2 semanas")}
                    </Button>
                  )}
                </div>
              </>
            ) : (
              <div className="user-admin-note">
                <Icon name="shield" size={18} />
                <p>{t("Los administradores no tienen semestre ni materias.")}</p>
              </div>
            )}

            {selectedUser.role !== "admin" && selectedUser.subjects?.length ? (
              <div className="user-detail-section">
                <span className="filter-label">{t("Materias")}</span>
                <p>{selectedUser.subjects.join(" · ")}</p>
              </div>
            ) : null}

            <div className="user-detail-section">
              <span className="filter-label">{t("Historial de incidentes")}</span>
              {selectedUser.incidents.length ? (
                <ul className="incident-list">
                  {selectedUser.incidents.map((item) => (
                    <li key={item.id}>
                      <div>
                        <strong>{t(INCIDENT_LABELS[item.type] || "Incidente")}</strong>
                        <span>{formatDateTime(item.at, lang)} · −{item.points} pts</span>
                      </div>
                      <p>{item.note}</p>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="muted">{t("Sin incidentes registrados.")}</p>
              )}
            </div>

            <div className="user-detail-section">
              <span className="filter-label">{t("Reservas del usuario")}</span>
              {selectedOrders.length ? (
                <ul className="user-order-list">
                  {selectedOrders.slice(0, 5).map((order) => (
                    <li key={order.id}>
                      <button type="button" onClick={() => navigate(`/admin/solicitudes/${order.id}`)}>
                        <span className="mono">{order.id}</span>
                        <span>{formatTimeRange(order.fromDate, order.fromTime, order.toDate, order.toTime, lang)}</span>
                        <StatusBadge status={order.status} />
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="muted">{t("Sin reservas.")}</p>
              )}
            </div>
          </div>
        ) : null}
      </Modal>

      <Modal
        open={formOpen}
        onClose={() => setFormOpen(false)}
        title={editingUser ? t("Editar usuario") : t("Agregar usuario")}
        size="md"
        footer={
          <>
            <Button variant="secondary" onClick={() => setFormOpen(false)}>{t("Cancelar")}</Button>
            <Button onClick={submitForm}>{t("Guardar usuario")}</Button>
          </>
        }
      >
        <div className="resource-form">
          <Field label={t("Nombre completo")} htmlFor="user-name" error={formErrors.name} required={t("Obligatorio")}>
            <Input id="user-name" value={form.name} onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))} />
          </Field>
          <Field label={t("Correo institucional")} htmlFor="user-email" error={formErrors.email} required={t("Obligatorio")} hint={t("Correo institucional válido")}>
            <Input id="user-email" type="email" value={form.email} onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))} />
          </Field>
          <div className="resource-form-row">
            <Field label={t("Rol")} htmlFor="user-role">
              <Select id="user-role" value={form.role} onChange={(event) => setForm((prev) => ({ ...prev, role: event.target.value }))}>
                <option value="student">{t("Estudiante")}</option>
                <option value="professor">{t("Profesor")}</option>
                <option value="admin">{t("Administrador")}</option>
              </Select>
            </Field>
            <Field label={t("Nivel de uso")} htmlFor="user-usage">
              <Select id="user-usage" value={form.usageLevel} onChange={(event) => setForm((prev) => ({ ...prev, usageLevel: event.target.value }))}>
                <option value="Bajo">{t("Bajo")}</option>
                <option value="Medio">{t("Medio")}</option>
                <option value="Alto">{t("Alto")}</option>
              </Select>
            </Field>
          </div>
          {form.role === "student" ? (
            <Field label={t("Semestre (estudiantes)")} htmlFor="user-semester" error={formErrors.semester}>
              <Input id="user-semester" type="number" min="1" max="12" value={form.semester} onChange={(event) => setForm((prev) => ({ ...prev, semester: event.target.value }))} />
            </Field>
          ) : null}
          {form.role !== "admin" ? (
            <Field label={t("Materias (separadas por coma)")} htmlFor="user-subjects">
              <Input id="user-subjects" value={form.subjects} onChange={(event) => setForm((prev) => ({ ...prev, subjects: event.target.value }))} />
            </Field>
          ) : null}
        </div>
      </Modal>

      <Modal
        open={incidentOpen}
        onClose={() => setIncidentOpen(false)}
        title={t("Registrar incidente")}
        description={selectedUser ? `${selectedUser.name} · ${t("Confiabilidad")} ${selectedUser.reliability}%` : ""}
        size="sm"
        footer={
          <>
            <Button variant="secondary" onClick={() => setIncidentOpen(false)}>{t("Cancelar")}</Button>
            <Button variant="danger" onClick={submitIncident}>{t("Registrar incidente")}</Button>
          </>
        }
      >
        <div className="resource-form">
          <Field label={t("Tipo de incidente")} htmlFor="incident-type">
            <Select id="incident-type" value={incident.type} onChange={(event) => setIncident((prev) => ({ ...prev, type: event.target.value }))}>
              <option value="retraso">{t("Retraso")}</option>
              <option value="danio">{t("Daño")}</option>
              <option value="extraviado">{t("Extravío")}</option>
            </Select>
          </Field>
          <Field label={t("Puntos descontados")} htmlFor="incident-points">
            <Input id="incident-points" type="number" min="1" max="50" value={incident.points} onChange={(event) => setIncident((prev) => ({ ...prev, points: event.target.value }))} />
          </Field>
          <Field label={t("Descripción del incidente")} htmlFor="incident-note" error={incidentError} required={t("Obligatorio")}>
            <textarea
              id="incident-note"
              className="input textarea"
              rows={4}
              value={incident.note}
              onChange={(event) => { setIncident((prev) => ({ ...prev, note: event.target.value })); setIncidentError(""); }}
            />
          </Field>
        </div>
      </Modal>

      <ConfirmDialog
        open={Boolean(blockTarget)}
        onClose={() => setBlockTarget(null)}
        onConfirm={confirmBlock}
        title={t("¿Bloquear a {name} por 2 semanas?", { name: blockTarget?.name || "" })}
        text={t("La cuenta no podrá iniciar sesión ni reservar hasta {date}.", { date: blockTarget ? addDaysISO(todayISO(), 14) : "" })}
        confirmLabel={t("Sí, bloquear")}
        tone="danger"
      />
    </div>
  );
}
