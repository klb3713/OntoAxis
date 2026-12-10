import type { ReactNode } from "react";

type PageHeaderProps = {
  title: string;
  description?: string;
  actions?: ReactNode;
};

export function PageHeader({ title, description, actions }: PageHeaderProps) {
  return (
    <header className="qd-page__header oa-page-header">
      <div className="oa-page-header__text">
        <h1 className="qd-page__title">{title}</h1>
        {description ? <p className="qd-page__subtitle">{description}</p> : null}
      </div>
      {actions ? <div className="oa-page-header__actions">{actions}</div> : null}
    </header>
  );
}
