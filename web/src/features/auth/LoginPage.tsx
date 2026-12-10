import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useLocation, useNavigate } from "react-router-dom";
import { toErrorMessage } from "../../api/errors";
import { useAuthRuntime } from "../../auth/AuthContext";
import type { SupportedLocale } from "../../config/runtime";
import { currentLocale, setLocale } from "../../i18n";
import { ThemeSelect } from "../../components/ThemeSelect";

type LoginLocationState = { from?: string };

export function LoginPage() {
  const { t } = useTranslation();
  const { config, authAdapter } = useAuthRuntime();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("demo@ontoaxis.local");
  const [password, setPassword] = useState("demo");
  const [displayName, setDisplayName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [redirecting, setRedirecting] = useState(false);

  const returnTo = (location.state as LoginLocationState | null)?.from ?? "/projects";
  const isOidc = config.authMode === "oidc";

  const handleLocaleChange = (locale: SupportedLocale) => {
    void setLocale(locale);
  };

  const handleMockLogin = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError(t("login.invalidEmail"));
      return;
    }
    if (!password) {
      setError(t("login.failed"));
      return;
    }
    setSubmitting(true);
    try {
      await authAdapter.login({ email, password, displayName: displayName || undefined });
      navigate(returnTo, { replace: true });
    } catch (loginError) {
      setError(toErrorMessage(loginError, t("login.failed")));
    } finally {
      setSubmitting(false);
    }
  };

  const handleOidcLogin = async () => {
    setError(null);
    setRedirecting(true);
    try {
      if (!authAdapter.startLogin) throw new Error("OIDC 适配器未提供登录跳转入口");
      await authAdapter.startLogin(returnTo);
    } catch (loginError) {
      setRedirecting(false);
      setError(toErrorMessage(loginError, t("login.failed")));
    }
  };

  return (
    <div className="oa-login">
      <section className="oa-login__intro">
        <div className="oa-login__brand">
          <span className="brand-mark" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span>{t("app.name")}</span>
        </div>
        <div className="oa-login__content">
          <h1>{t("login.title")}</h1>
          <p>{t("login.subtitle")}</p>
          <ul className="oa-login__features">
            <li>
              <strong>{t("login.feature1Title")}</strong>
              <span>{t("login.feature1Text")}</span>
            </li>
            <li>
              <strong>{t("login.feature2Title")}</strong>
              <span>{t("login.feature2Text")}</span>
            </li>
            <li>
              <strong>{t("login.feature3Title")}</strong>
              <span>{t("login.feature3Text")}</span>
            </li>
          </ul>
        </div>
        <p className="oa-login__copyright">{t("login.copyright")}</p>
      </section>

      <section className="oa-login__panel">
        <div className="oa-login__top">
          <div className="oa-inline-field">
            <ThemeSelect />
            <label className="oa-locale">
              <span className="sr-only">{t("login.language")}</span>
              <select
                className="qd-field qd-field--compact"
                aria-label={t("login.language")}
                value={currentLocale()}
                onChange={(event) => handleLocaleChange(event.target.value as SupportedLocale)}
              >
                <option value="zh-CN">简体中文</option>
                <option value="en">English</option>
              </select>
            </label>
          </div>
        </div>

        <div className="qd-card oa-login__card">
          <div className="oa-login__heading">
            <span className={`qd-chip ${isOidc ? "qd-chip--success" : "qd-chip--warning"}`}>
              {isOidc ? t("layout.oidcBadge") : t("layout.mockAuthBadge")}
            </span>
            <h2>{isOidc ? t("login.oidc") : t("login.signIn")}</h2>
          </div>

          {error ? (
            <div className="oa-notice oa-notice--danger" role="alert">
              <div className="oa-notice__body">{error}</div>
            </div>
          ) : null}

          {isOidc ? (
            <>
              <p className="oa-muted">{t("login.oidcHint")}</p>
              <button
                type="button"
                className="qd-button qd-button--primary oa-block"
                onClick={() => void handleOidcLogin()}
                disabled={redirecting}
              >
                {redirecting ? t("login.signingIn") : t("login.oidc")}
              </button>
            </>
          ) : (
            <>
              <p className="oa-muted">{t("login.mockHint")}</p>
              <form className="oa-form" noValidate onSubmit={handleMockLogin}>
                <label className="oa-label">
                  <span>{t("login.email")}</span>
                  <input
                    type="email"
                    required
                    autoComplete="username"
                    className="qd-field"
                    value={email}
                    placeholder={t("login.emailPlaceholder")}
                    onChange={(event) => setEmail(event.target.value)}
                  />
                </label>
                <label className="oa-label">
                  <span>{t("login.password")}</span>
                  <input
                    type="password"
                    required
                    autoComplete="current-password"
                    className="qd-field"
                    value={password}
                    placeholder={t("login.passwordPlaceholder")}
                    onChange={(event) => setPassword(event.target.value)}
                  />
                </label>
                <label className="oa-label">
                  <span>
                    {t("login.displayName")} <small>{t("common.optional")}</small>
                  </span>
                  <input
                    className="qd-field"
                    value={displayName}
                    placeholder={t("login.displayNamePlaceholder")}
                    onChange={(event) => setDisplayName(event.target.value)}
                  />
                </label>
                <button type="submit" className="qd-button qd-button--primary oa-block" disabled={submitting}>
                  {submitting ? t("login.signingIn") : t("login.signIn")}
                </button>
              </form>
              <p className="oa-login__demo">{t("login.demoHint")}</p>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
