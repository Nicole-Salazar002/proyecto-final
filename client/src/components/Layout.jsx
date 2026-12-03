import React, { useEffect, useRef, useState } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useStore } from "../lib/store";
import { useI18n } from "../lib/useI18n";
import Icon, { LogoMark } from "./Icon";
import { Avatar, Button, ConfirmDialog, IconButton, useToast } from "./ui";

function Brand({ onClick, compact = false }) {
  return (
    <button type="button" className={`brand ${compact ? "brand-compact" : ""}`} onClick={onClick}>
      <LogoMark size={compact ? 32 : 38} />
      <span className="brand-copy">
        <strong>COCOA</strong>
        <span>RESERVA</span>
      </span>
    </button>
  );
}

function LanguageToggle({ className = "" }) {
  const { state, setLang } = useStore();
  const { t } = useI18n();
  return (
    <button
      type="button"
      className={`language-toggle ${className}`}
      onClick={() => setLang(state.lang === "es" ? "en" : "es")}
      aria-label={t("Cambiar idioma")}
    >
      <Icon name="globe" size={17} />
      <span className={state.lang === "es" ? "is-active" : ""}>ES</span>
      <span className="language-sep">/</span>
      <span className={state.lang === "en" ? "is-active" : ""}>EN</span>
    </button>
  );
}

function UserMenu() {
  const { currentUser, logout, switchView, resetDemo, state } = useStore();
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const { toast } = useToast();
  const ref = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    function onClick(event) {
      if (ref.current && !ref.current.contains(event.target)) setOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  if (!currentUser) return null;

  return (
    <div className="user-menu" ref={ref}>
      <button type="button" className="user-chip" onClick={() => setOpen((value) => !value)} aria-expanded={open}>
        <Avatar name={currentUser.name} size="sm" />
        <span className="user-chip-copy">
          <small>{t("Vista actual")}</small>
          <strong>{currentUser.name.split(" ")[0]}</strong>
        </span>
        <Icon name="chevronDown" size={15} />
      </button>
      {open ? (
        <div className="user-dropdown">
          <div className="user-dropdown-head">
            <Avatar name={currentUser.name} />
            <div>
              <strong>{currentUser.name}</strong>
              <span>{currentUser.email}</span>
            </div>
          </div>
          <div className="user-dropdown-role">
            <span>{t(currentUser.role === "admin" ? "Administrador" : currentUser.role === "professor" ? "Profesor" : "Estudiante")}</span>
            <span className={`role-dot ${currentUser.role}`} />
          </div>
          <div className="dropdown-divider" />
          {state.session.view === "student" ? (
            <button type="button" className="dropdown-item" onClick={() => { setOpen(false); switchView("admin"); navigate("/admin"); }}>
              <Icon name="shield" size={17} />
              {t("Cambiar a administración")}
            </button>
          ) : (
            <button type="button" className="dropdown-item" onClick={() => { setOpen(false); switchView("student"); navigate("/reservar"); }}>
              <Icon name="user" size={17} />
              {t("Cambiar a estudiante")}
            </button>
          )}
          <button type="button" className="dropdown-item" onClick={() => { setOpen(false); setConfirmReset(true); }}>
            <Icon name="refresh" size={17} />
            {t("Restablecer datos de demostración")}
          </button>
          <div className="dropdown-divider" />
          <button type="button" className="dropdown-item dropdown-danger" onClick={() => { setOpen(false); logout(); navigate("/login"); }}>
            <Icon name="logout" size={17} />
            {t("Cerrar sesión")}
          </button>
        </div>
      ) : null}
      <ConfirmDialog
        open={confirmReset}
        onClose={() => setConfirmReset(false)}
        onConfirm={() => {
          resetDemo();
          setConfirmReset(false);
          setOpen(false);
          toast(t("Datos restablecidos."));
          navigate("/login");
        }}
        title={t("¿Restablecer todos los datos del prototipo?")}
        text={t("Se perderán las reservas, usuarios y cambios que hayas hecho.")}
        confirmLabel={t("Sí, restablecer")}
        tone="danger"
      />
    </div>
  );
}

export function StudentLayout() {
  const { state } = useStore();
  const { t } = useI18n();
  const navigate = useNavigate();
  const location = useLocation();
  const cartCount = state.cart.items.length;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname]);

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">{t("Saltar al contenido")}</a>
      <header className="site-header">
        <div className="site-header-inner">
          <Brand onClick={() => navigate("/reservar")} />
          <nav className="main-nav" aria-label={t("Navegación principal")}>
            <NavLink to="/reservar" className={({ isActive }) => (isActive ? "nav-link is-active" : "nav-link")}>
              {t("Reservar")}
            </NavLink>
            <NavLink to="/mis-reservas" className={({ isActive }) => (isActive ? "nav-link is-active" : "nav-link")}>
              {t("Mis reservas")}
            </NavLink>
          </nav>
          <div className="header-actions">
            <LanguageToggle />
            <button
              type="button"
              className="cart-button"
              onClick={() => navigate("/carrito")}
              aria-label={`${t("Carrito")} · ${t(cartCount === 1 ? "{n} ítem" : "{n} ítems", { n: cartCount })}`}
            >
              <Icon name="cart" size={21} />
              {cartCount ? <span className="cart-count">{cartCount}</span> : null}
            </button>
            <UserMenu />
          </div>
        </div>
      </header>
      <main id="main-content" className="site-main">
        <Outlet />
      </main>
      <footer className="site-footer">
        <div className="site-footer-inner">
          <div className="footer-brand">
            <LogoMark size={28} />
            <div>
              <strong>COCOA Reserva</strong>
              <span>{t("Prototipo interactivo")} · {t("Sin autenticación, correos ni reservas reales")}</span>
            </div>
          </div>
          <div className="footer-links">
            <button type="button" onClick={() => navigate("/reservar")}>{t("Reservar")}</button>
            <button type="button" onClick={() => navigate("/mis-reservas")}>{t("Mis reservas")}</button>
          </div>
        </div>
      </footer>
      <nav className="mobile-nav" aria-label={t("Navegación principal")}>
        <NavLink to="/reservar" className={({ isActive }) => (isActive ? "mobile-nav-item is-active" : "mobile-nav-item")}>
          <Icon name="calendar" size={21} />
          <span>{t("Reservar")}</span>
        </NavLink>
        <NavLink to="/mis-reservas" className={({ isActive }) => (isActive ? "mobile-nav-item is-active" : "mobile-nav-item")}>
          <Icon name="clipboard" size={21} />
          <span>{t("Mis reservas")}</span>
        </NavLink>
        <NavLink to="/carrito" className={({ isActive }) => (isActive ? "mobile-nav-item is-active" : "mobile-nav-item")}>
          <span className="mobile-cart-icon">
            <Icon name="cart" size={21} />
            {cartCount ? <span className="cart-count">{cartCount}</span> : null}
          </span>
          <span>{t("Carrito")}</span>
        </NavLink>
      </nav>
    </div>
  );
}

const ADMIN_NAV = [
  { to: "/admin", end: true, label: "Panel", icon: "grid" },
  { to: "/admin/solicitudes", label: "Solicitudes", icon: "clipboard" },
  { to: "/admin/inventario", label: "Inventario", icon: "box" },
  { to: "/admin/usuarios", label: "Usuarios", icon: "users" },
  { to: "/admin/reportes", label: "Reportes", icon: "chart" },
];

export function AdminLayout() {
  const { currentUser, switchView, logout, resetDemo, state } = useStore();
  const { t } = useI18n();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const { toast } = useToast();
  const pendingCount = state.orders.filter((order) => order.status === "pending").length;

  useEffect(() => {
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname]);

  return (
    <div className="admin-shell">
      <a className="skip-link" href="#admin-main">{t("Saltar al contenido")}</a>
      <aside className={`admin-sidebar ${mobileOpen ? "is-open" : ""}`}>
        <div className="admin-sidebar-head">
          <Brand compact onClick={() => navigate("/admin")} />
          <IconButton label={t("Cerrar")} icon="x" className="admin-sidebar-close" onClick={() => setMobileOpen(false)} />
        </div>
        <p className="admin-sidebar-label">{t("Panel administrativo")}</p>
        <nav className="admin-nav" aria-label={t("Panel administrativo")}>
          {ADMIN_NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => (isActive ? "admin-nav-item is-active" : "admin-nav-item")}
            >
              <Icon name={item.icon} size={19} />
              <span>{t(item.label)}</span>
              {item.label === "Solicitudes" && pendingCount ? <span className="admin-nav-count">{pendingCount}</span> : null}
            </NavLink>
          ))}
        </nav>
        <div className="admin-sidebar-footer">
          <div className="admin-user">
            <Avatar name={currentUser?.name || ""} size="sm" />
            <div>
              <strong>{currentUser?.name}</strong>
              <span>{t("Administrador")}</span>
            </div>
          </div>
          <button type="button" className="admin-side-link" onClick={() => { switchView("student"); navigate("/reservar"); }}>
            <Icon name="user" size={17} />
            {t("Volver a vista estudiante")}
          </button>
          <button type="button" className="admin-side-link" onClick={() => setConfirmReset(true)}>
            <Icon name="refresh" size={17} />
            {t("Restablecer")}
          </button>
          <button type="button" className="admin-side-link" onClick={() => { logout(); navigate("/login"); }}>
            <Icon name="logout" size={17} />
            {t("Cerrar sesión")}
          </button>
        </div>
      </aside>
      {mobileOpen ? <button type="button" className="admin-sidebar-backdrop" aria-label={t("Cerrar")} onClick={() => setMobileOpen(false)} /> : null}
      <div className="admin-content">
        <header className="admin-topbar">
          <button type="button" className="admin-menu-button" onClick={() => setMobileOpen(true)} aria-label={t("Abrir menú")}>
            <Icon name="menu" size={22} />
          </button>
          <div className="admin-topbar-title">
            <span>{t("Panel administrativo")}</span>
            <strong>{t("Bodega COCOA")}</strong>
          </div>
          <div className="admin-topbar-actions">
            <LanguageToggle />
            <div className="admin-topbar-user">
              <Avatar name={currentUser?.name || ""} size="sm" />
              <span>{currentUser?.name}</span>
            </div>
          </div>
        </header>
        <main id="admin-main" className="admin-main">
          <Outlet />
        </main>
      </div>
      <ConfirmDialog
        open={confirmReset}
        onClose={() => setConfirmReset(false)}
        onConfirm={() => {
          resetDemo();
          setConfirmReset(false);
          toast(t("Datos restablecidos."));
          navigate("/login");
        }}
        title={t("¿Restablecer todos los datos del prototipo?")}
        text={t("Se perderán las reservas, usuarios y cambios que hayas hecho.")}
        confirmLabel={t("Sí, restablecer")}
        tone="danger"
      />
    </div>
  );
}
