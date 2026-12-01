import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../lib/store";
import { useI18n } from "../lib/useI18n";
import Icon, { LogoMark } from "../components/Icon";
import { Button, Field, Input, useToast } from "../components/ui";

export default function Login() {
  const { currentUser, login, demoLogin, setLang, state } = useStore();
  const { t, lang } = useI18n();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (currentUser) {
      navigate(currentUser.role === "admin" ? "/admin" : "/reservar", { replace: true });
    }
  }, [currentUser, navigate]);

  function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setFieldErrors({});
    const nextErrors = {};
    if (!email.trim()) nextErrors.email = t("Este campo es obligatorio.");
    if (!password) nextErrors.password = t("Escribe una contraseña.");
    if (Object.keys(nextErrors).length) {
      setFieldErrors(nextErrors);
      return;
    }
    setLoading(true);
    window.setTimeout(() => {
      const result = login({ email, password });
      setLoading(false);
      if (!result.ok) {
        if (result.error === "email") {
          setError(t("Usa tu correo institucional @estud.usfq.edu.ec o @usfq.edu.ec."));
        } else if (result.error === "not-found") {
          setError(t("No encontramos una cuenta activa con ese correo. Usa el acceso de demostración."));
        } else {
          setError(t("Ocurrió un error. Inténtalo de nuevo."));
        }
        return;
      }
      toast(t("Bienvenido") + `, ${result.user.name.split(" ")[0]}.`);
      navigate(result.user.role === "admin" ? "/admin" : "/reservar", { replace: true });
    }, 350);
  }

  function handleDemo(role) {
    const result = demoLogin(role);
    if (result.ok) {
      toast(t("Acceso de demostración") + ` · ${role === "admin" ? t("Administrador") : t("Estudiante")}`);
      navigate(role === "admin" ? "/admin" : "/reservar", { replace: true });
    }
  }

  return (
    <div className="login-page">
      <section className="login-hero" aria-label={t("COCOA Reserva")}>
        <div className="login-hero-orbit orbit-one" aria-hidden="true" />
        <div className="login-hero-orbit orbit-two" aria-hidden="true" />
        <div className="login-hero-inner">
          <div className="login-brand">
            <LogoMark size={42} />
            <span>COCOA · USFQ</span>
          </div>
          <h1>
            {t("Reserva lo que necesitas.")}
            <br />
            <span>{t("Crea lo que imaginas.")}</span>
          </h1>
          <p className="login-hero-text">
            {t("Consulta disponibilidad y solicita equipos audiovisuales y espacios físicos de COCOA.")}
          </p>
          <div className="login-schedule">
            <span className="login-schedule-icon"><Icon name="clock" size={20} /></span>
            <div>
              <strong>{t("Horario regular")}</strong>
              <span>{t("Lunes a viernes · retiros 08:30–17:00")}</span>
            </div>
          </div>
          <div className="login-hero-foot">
            <span className="hero-pill"><Icon name="shield" size={15} /> {t("Acceso institucional")}</span>
            <span className="hero-pill"><Icon name="box" size={15} /> {t("Prototipo funcional")}</span>
          </div>
        </div>
      </section>

      <section className="login-panel">
        <div className="login-panel-top">
          <span className="login-mini-brand">
            <LogoMark size={30} />
            <strong>COCOA</strong>
          </span>
          <button
            type="button"
            className="language-toggle"
            onClick={() => setLang(state.lang === "es" ? "en" : "es")}
            aria-label={t("Cambiar idioma")}
          >
            <Icon name="globe" size={17} />
            <span className={lang === "es" ? "is-active" : ""}>ES</span>
            <span className="language-sep">/</span>
            <span className={lang === "en" ? "is-active" : ""}>EN</span>
          </button>
        </div>

        <div className="login-form-wrap">
          <p className="eyebrow">{t("Acceso institucional")}</p>
          <h2>{t("Bienvenido")}</h2>
          <p className="login-subtitle">
            {t("Ingresa con un correo @estud.usfq.edu.ec o @usfq.edu.ec. No existe registro público.")}
          </p>

          <form onSubmit={handleSubmit} className="login-form" noValidate>
            <Field
              label={t("Correo institucional")}
              htmlFor="login-email"
              error={fieldErrors.email}
              required={t("Obligatorio")}
            >
              <Input
                id="login-email"
                type="email"
                autoComplete="email"
                placeholder={t("nombre@estud.usfq.edu.ec")}
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                aria-invalid={Boolean(fieldErrors.email)}
                aria-describedby={fieldErrors.email ? "login-email-error" : undefined}
              />
            </Field>
            <Field
              label={t("Contraseña")}
              htmlFor="login-password"
              error={fieldErrors.password}
              required={t("Obligatorio")}
            >
              <div className="password-wrap">
                <Input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  aria-invalid={Boolean(fieldErrors.password)}
                  aria-describedby={fieldErrors.password ? "login-password-error" : undefined}
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword((value) => !value)}
                  aria-label={showPassword ? t("Ocultar contraseña") : t("Mostrar contraseña")}
                >
                  <Icon name={showPassword ? "eye" : "eye"} size={18} />
                </button>
              </div>
            </Field>

            <div className="login-row">
              <label className="checkbox-label">
                <input type="checkbox" checked={remember} onChange={(event) => setRemember(event.target.checked)} />
                <span>{t("Recordarme")}</span>
              </label>
              <button
                type="button"
                className="text-button"
                onClick={() => toast(t("Recuperación de acceso simulada. En el prototipo usa el acceso de demostración."), "info")}
              >
                {t("Recuperar acceso")}
              </button>
            </div>

            {error ? (
              <div className="login-error" role="alert">
                <Icon name="alert" size={18} />
                <span>{error}</span>
              </div>
            ) : null}

            <Button type="submit" size="lg" loading={loading} className="login-submit">
              {t("Ingresar")}
            </Button>
          </form>

          <div className="demo-box">
            <div className="demo-box-head">
              <span className="demo-icon"><Icon name="sparkles" size={18} /></span>
              <div>
                <strong>{t("Acceso de demostración")}</strong>
                <p>{t("El acceso se simula; no se procesan credenciales.")}</p>
              </div>
            </div>
            <div className="demo-actions">
              <Button variant="secondary" icon="user" onClick={() => handleDemo("student")}>
                {t("Entrar como estudiante")}
              </Button>
              <Button variant="ghost" icon="shield" onClick={() => handleDemo("admin")}>
                {t("Entrar como administrador")}
              </Button>
            </div>
          </div>

          <p className="login-legal">
            {t("Prototipo interactivo · Sin autenticación, correos ni reservas reales")}
          </p>
        </div>
      </section>
    </div>
  );
}
