import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { toErrorMessage } from "../api/errors";

export function LoadingBlock({ label }: { label?: string }) {
  const { t } = useTranslation();
  return (
    <div className="oa-state" role="status" aria-live="polite">
      <span className="oa-spinner" aria-hidden="true" />
      <span>{label ?? t("common.loading")}</span>
    </div>
  );
}

export function ErrorBlock({ error, onRetry, title }: { error: unknown; onRetry?: () => void; title?: string }) {
  const { t } = useTranslation();
  return (
    <div className="oa-notice oa-notice--danger" role="alert">
      <div className="oa-notice__body">
        <strong>{title ?? t("common.errorTitle")}</strong>
        <p>{toErrorMessage(error, t("errors.requestFailed"))}</p>
      </div>
      {onRetry ? (
        <button type="button" className="qd-button qd-button--quiet" onClick={onRetry}>
          {t("common.retry")}
        </button>
      ) : null}
    </div>
  );
}

export function EmptyBlock({ title, description, action }: { title: string; description?: string; action?: ReactNode }) {
  return (
    <div className="oa-empty">
      <span className="oa-empty__glyph" aria-hidden="true">
        ◇
      </span>
      <strong>{title}</strong>
      {description ? <p>{description}</p> : null}
      {action ? <div className="oa-empty__action">{action}</div> : null}
    </div>
  );
}
