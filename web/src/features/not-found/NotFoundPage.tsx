import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { PageHeader } from "../../components/PageHeader";

export function NotFoundPage() {
  const { t } = useTranslation();
  return (
    <div className="page">
      <PageHeader title={t("notFound.title")} description={t("notFound.description")} />
      <section className="qd-card">
        <div className="oa-empty">
          <p className="oa-empty__code">404</p>
          <Link className="qd-button qd-button--primary" to="/projects">{t("notFound.back")}</Link>
        </div>
      </section>
    </div>
  );
}
