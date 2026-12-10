import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useCreate, useList, type HttpError } from "@refinedev/core";
import { toErrorMessage } from "../../api/errors";
import type { Project, ProjectInput } from "../../api/types";
import { EmptyBlock, ErrorBlock, LoadingBlock } from "../../components/AsyncState";
import { Modal } from "../../components/Modal";
import { PageHeader } from "../../components/PageHeader";
import { Pagination } from "../../components/Pagination";
import { formatDateTime } from "../../lib/format";
import { useDebouncedValue } from "../../lib/useDebouncedValue";

const PAGE_SIZE = 10;
const EMPTY_FORM: ProjectInput = { name: "", displayName: "", description: "" };

export function ProjectsPage() {
  const { t } = useTranslation();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebouncedValue(search);
  const [createOpen, setCreateOpen] = useState(false);
  const [form, setForm] = useState<ProjectInput>(EMPTY_FORM);
  const [formError, setFormError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const { query } = useList<Project>({
    resource: "projects",
    pagination: { currentPage: page, pageSize: PAGE_SIZE },
    filters: debouncedSearch ? [{ field: "q", operator: "contains", value: debouncedSearch }] : [],
    sorters: [{ field: "updatedAt", order: "desc" }],
  });
  const createMutation = useCreate<Project, HttpError, ProjectInput>({ resource: "projects" });

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch]);

  const projects = query.data?.data ?? [];
  const total = query.data?.total ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  const openCreate = () => {
    setForm(EMPTY_FORM);
    setFormError(null);
    setCreateOpen(true);
  };

  const handleCreate = async (event: React.FormEvent) => {
    event.preventDefault();
    setFormError(null);
    if (!form.name.trim() || !form.displayName.trim()) {
      setFormError(t("projects.createFailed"));
      return;
    }
    try {
      await createMutation.mutateAsync({ values: form });
      setCreateOpen(false);
      setNotice(t("projects.createSuccess"));
      await query.refetch();
    } catch (error) {
      setFormError(toErrorMessage(error, t("projects.createFailed")));
    }
  };

  return (
    <div className="page">
      <PageHeader
        title={t("projects.title")}
        description={t("projects.description")}
        actions={
          <button type="button" className="qd-button qd-button--primary" onClick={openCreate}>
            <span aria-hidden="true">＋</span> {t("projects.create")}
          </button>
        }
      />

      {notice ? (
        <div className="oa-notice oa-notice--success" role="status">
          <div className="oa-notice__body">{notice}</div>
          <button type="button" className="qd-icon-button" aria-label={t("common.close")} onClick={() => setNotice(null)}>
            ×
          </button>
        </div>
      ) : null}

      <section className="qd-card oa-card">
        <div className="oa-toolbar">
          <label className="oa-search">
            <span className="oa-search__icon" aria-hidden="true">
              ⌕
            </span>
            <input
              type="search"
              className="qd-field oa-search__input"
              value={search}
              placeholder={t("projects.searchPlaceholder")}
              aria-label={t("common.search")}
              onChange={(event) => setSearch(event.target.value)}
            />
          </label>
          <span className="oa-count">{t("projects.count", { count: total })}</span>
        </div>

        {query.isLoading ? <LoadingBlock /> : null}
        {query.isError ? <ErrorBlock error={query.error} onRetry={() => void query.refetch()} /> : null}
        {!query.isLoading && !query.isError && projects.length === 0 ? (
          <EmptyBlock
            title={t("projects.empty")}
            action={
              <button type="button" className="qd-button" onClick={openCreate}>
                {t("projects.create")}
              </button>
            }
          />
        ) : null}

        {projects.length > 0 ? (
          <>
            <div className="qd-table-wrap">
              <table className="qd-table oa-table">
                <thead>
                  <tr>
                    <th>{t("common.displayName")}</th>
                    <th>{t("common.description")}</th>
                    <th>{t("projects.workspace")}</th>
                    <th>{t("common.owner")}</th>
                    <th>{t("common.updatedAt")}</th>
                  </tr>
                </thead>
                <tbody>
                  {projects.map((project) => (
                    <tr key={project.id}>
                      <td>
                        <div className="oa-entity">
                          <span className="oa-entity__mark" aria-hidden="true">
                            {project.displayName.slice(0, 1)}
                          </span>
                          <div className="oa-entity__body">
                            <strong>{project.displayName}</strong>
                            <code className="oa-entity__id">{project.name}</code>
                          </div>
                        </div>
                      </td>
                      <td className="oa-table__desc">{project.description || "—"}</td>
                      <td>
                        <span className="qd-chip qd-chip--outline">{project.workspaceId}</span>
                      </td>
                      <td>{project.ownerId}</td>
                      <td className="oa-muted">{formatDateTime(project.updatedAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Pagination page={page} totalPages={totalPages} total={total} onChange={setPage} />
          </>
        ) : null}
      </section>

      <Modal
        open={createOpen}
        title={t("projects.create")}
        onClose={() => setCreateOpen(false)}
        footer={
          <>
            <button type="button" className="qd-button qd-button--quiet" onClick={() => setCreateOpen(false)}>
              {t("common.cancel")}
            </button>
            <button
              type="submit"
              form="create-project-form"
              className="qd-button qd-button--primary"
              disabled={createMutation.mutation.isPending}
            >
              {createMutation.mutation.isPending ? t("common.loading") : t("common.create")}
            </button>
          </>
        }
      >
        <form id="create-project-form" className="oa-form" onSubmit={handleCreate}>
          {formError ? (
            <div className="oa-notice oa-notice--danger" role="alert">
              <div className="oa-notice__body">{formError}</div>
            </div>
          ) : null}
          <label className="oa-label">
            <span>{t("projects.name")}</span>
            <input
              required
              className="qd-field"
              pattern="[a-z0-9][a-z0-9-]*"
              title="小写字母、数字与中划线"
              value={form.name}
              placeholder={t("projects.namePlaceholder")}
              onChange={(event) => setForm({ ...form, name: event.target.value })}
            />
          </label>
          <label className="oa-label">
            <span>{t("projects.displayName")}</span>
            <input
              required
              className="qd-field"
              value={form.displayName}
              placeholder={t("projects.displayNamePlaceholder")}
              onChange={(event) => setForm({ ...form, displayName: event.target.value })}
            />
          </label>
          <label className="oa-label">
            <span>{t("common.description")}</span>
            <textarea
              rows={3}
              className="qd-field"
              value={form.description}
              placeholder={t("projects.descriptionPlaceholder")}
              onChange={(event) => setForm({ ...form, description: event.target.value })}
            />
          </label>
        </form>
      </Modal>
    </div>
  );
}
