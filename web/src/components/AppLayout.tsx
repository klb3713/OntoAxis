import { Fragment, useState, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import type { SupportedLocale } from "../config/runtime";
import { useAuthRuntime } from "../auth/AuthContext";
import { loadSession } from "../auth/session";
import { currentLocale, setLocale } from "../i18n";
import { ThemeSelect } from "./ThemeSelect";

type NavGroup = "workspace" | "modeling" | "data" | "analysis" | "governance";

type NavItem = {
  to: string;
  labelKey: string;
  group: NavGroup;
  icon: ReactNode;
};

const iconProps = {
  width: 16,
  height: 16,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

const NAV_ITEMS: NavItem[] = [
  {
    to: "/projects",
    labelKey: "nav.projects",
    group: "workspace",
    icon: (
      <svg {...iconProps}>
        <path d="M3 7.5A2.5 2.5 0 0 1 5.5 5H10l2 2h6.5A2.5 2.5 0 0 1 21 9.5v7A2.5 2.5 0 0 1 18.5 19h-13A2.5 2.5 0 0 1 3 16.5z" />
      </svg>
    ),
  },
  {
    to: "/ontology",
    labelKey: "nav.ontology",
    group: "modeling",
    icon: (
      <svg {...iconProps}>
        <circle cx="12" cy="5" r="2.2" />
        <circle cx="5" cy="18" r="2.2" />
        <circle cx="19" cy="18" r="2.2" />
        <path d="M12 7.4v3.1M5 15.8v-2.2a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v2.2" />
      </svg>
    ),
  },
  {
    to: "/datasets",
    labelKey: "nav.datasets",
    group: "data",
    icon: (
      <svg {...iconProps}>
        <ellipse cx="12" cy="5.5" rx="7" ry="2.8" />
        <path d="M5 5.5v6c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8v-6M5 11.5v6c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8v-6" />
      </svg>
    ),
  },
  {
    to: "/object-explorer",
    labelKey: "nav.objectExplorer",
    group: "analysis",
    icon: (
      <svg {...iconProps}>
        <circle cx="11" cy="11" r="6.5" />
        <path d="m16 16 4 4M8.5 11h5M11 8.5v5" />
      </svg>
    ),
  },
  {
    to: "/queries",
    labelKey: "nav.queries",
    group: "analysis",
    icon: (
      <svg {...iconProps}>
        <path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14" />
      </svg>
    ),
  },
  {
    to: "/approvals",
    labelKey: "nav.approvals",
    group: "governance",
    icon: (
      <svg {...iconProps}>
        <path d="M12 3.5 19 6v5.2c0 4.3-2.9 7.6-7 8.8-4.1-1.2-7-4.5-7-8.8V6z" />
        <path d="m8.8 11.8 2.2 2.2 4.2-4.4" />
      </svg>
    ),
  },
];

const NAV_GROUPS: Array<{ key: NavGroup; labelKey: string }> = [
  { key: "workspace", labelKey: "nav.groupWorkspace" },
  { key: "modeling", labelKey: "nav.groupModeling" },
  { key: "data", labelKey: "nav.groupData" },
  { key: "analysis", labelKey: "nav.groupAnalysis" },
  { key: "governance", labelKey: "nav.groupGovernance" },
];

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <span />
      <span />
      <span />
    </span>
  );
}

export function AppLayout() {
  const { t } = useTranslation();
  const { config, authAdapter } = useAuthRuntime();
  const [session, setSession] = useState(() => loadSession());
  const navigate = useNavigate();
  const location = useLocation();

  const activeItem = [...NAV_ITEMS]
    .sort((a, b) => b.to.length - a.to.length)
    .find((item) => location.pathname === item.to || location.pathname.startsWith(`${item.to}/`));

  const handleLogout = async () => {
    await authAdapter.logout();
    setSession(null);
    if (config.authMode === "mock") navigate("/login", { replace: true });
  };

  const handleLocaleChange = (locale: SupportedLocale) => {
    void setLocale(locale);
  };

  return (
    <div className="qd-app">
      <aside className="qd-sidebar">
        <div className="qd-sidebar__brand">
          <div className="oa-brand">
            <BrandMark />
            <div className="oa-brand__text">
              <span className="oa-brand__name">{t("app.name")}</span>
              <span className="oa-brand__tagline">{t("app.tagline")}</span>
            </div>
          </div>
        </div>

        <div className="qd-sidebar__body">
          <nav className="qd-sidebar__nav" aria-label={t("nav.sectionMain")}>
            {NAV_GROUPS.map((group) => (
              <Fragment key={group.key}>
                <div className="qd-sidebar__group">{t(group.labelKey)}</div>
                {NAV_ITEMS.filter((item) => item.group === group.key).map((item) => (
                  <NavLink key={item.to} to={item.to} className="qd-nav-item">
                    <span className="qd-nav-item__icon">{item.icon}</span>
                    <span>{t(item.labelKey)}</span>
                  </NavLink>
                ))}
              </Fragment>
            ))}
          </nav>
        </div>

        <div className="qd-sidebar__footer">
          <div className="oa-sidebar-footer">
            <div className="qd-sidebar__nav">
              <span className={`qd-chip ${config.apiMode === "mock" ? "qd-chip--warning" : "qd-chip--success"}`}>
                {config.apiMode === "mock" ? t("layout.mockBadge") : t("layout.httpBadge")}
              </span>
              <span className="qd-chip qd-chip--outline">
                {config.authMode === "oidc" ? t("layout.oidcBadge") : t("layout.mockAuthBadge")}
              </span>
            </div>
            <p className="oa-sidebar-note">{t("app.stage")}</p>
          </div>
        </div>
      </aside>

      <div className="qd-main">
        <header className="qd-topbar">
          <div className="oa-crumb">
            <span>{t("app.name")}</span>
            <span aria-hidden="true">/</span>
            <span className="oa-crumb__current">{activeItem ? t(activeItem.labelKey) : t("nav.sectionMain")}</span>
          </div>
          <div className="oa-topbar__actions">
            <ThemeSelect />
            <label className="oa-locale">
              <span className="sr-only">{t("layout.language")}</span>
              <select
                className="qd-field qd-field--compact"
                aria-label={t("layout.language")}
                value={currentLocale()}
                onChange={(event) => handleLocaleChange(event.target.value as SupportedLocale)}
              >
                <option value="zh-CN">简体中文</option>
                <option value="en">English</option>
              </select>
            </label>
            {session ? (
              <div className="oa-user">
                <span className="oa-user__avatar" aria-hidden="true">
                  {session.user.displayName.slice(0, 1).toUpperCase()}
                </span>
                <span className="oa-user__meta">
                  <strong>{session.user.displayName}</strong>
                  <small>{session.user.email}</small>
                </span>
              </div>
            ) : null}
            <button type="button" className="qd-button qd-button--quiet" onClick={handleLogout}>
              {t("layout.logout")}
            </button>
          </div>
        </header>

        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
