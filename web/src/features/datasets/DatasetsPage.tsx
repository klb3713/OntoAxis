import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useCreate, useCustom, useList, type HttpError } from "@refinedev/core";
import { toErrorMessage } from "../../api/errors";
import type { Dataset, DatasetPreview } from "../../api/types";
import { EmptyBlock, ErrorBlock, LoadingBlock } from "../../components/AsyncState";
import { Modal } from "../../components/Modal";
import { PageHeader } from "../../components/PageHeader";
import { Pagination } from "../../components/Pagination";
import { formatDateTime } from "../../lib/format";
import { useDebouncedValue } from "../../lib/useDebouncedValue";

const PAGE_SIZE = 10;

type DatasetInput = {
  name: string;
  displayName: string;
  description?: string;
  format: "ICEBERG" | "PARQUET";
  storageLocation?: string;
};

const EMPTY_FORM: DatasetInput = {
  name: "",
  displayName: "",
  description: "",
  format: "ICEBERG",
  storageLocation: "",
};

export function DatasetsPage() {
  const { t } = useTranslation();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebouncedValue(search);
  const [previewId, setPreviewId] = useState<string | null>(null);
  const [createOpen, setCreateOpen] = useState(false);
  const [form, setForm] = useState<DatasetInput>(EMPTY_FORM);
  const [formError, setFormError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const { query } = useList<Dataset>({
    resource: "datasets",
    pagination: { currentPage: page, pageSize: PAGE_SIZE },
    filters: debouncedSearch ? [{ field: "q", operator: "contains", value: debouncedSearch }] : [],
    sorters: [{ field: "updatedAt", order: "desc" }],
  });
  const createMutation = useCreate<Dataset, HttpError, DatasetInput>({ resource: "datasets" });
  const previewQuery = useCustom<DatasetPreview, HttpError>({
    url: `datasets/${previewId ?? ""}/preview`,
    method: "get",
    queryOptions: { enabled: Boolean(previewId) },
  });

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch]);

  const datasets = query.data?.data ?? [];
  const total = query.data?.total ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const preview = previewQuery.query.data?.data;

  const openCreate = () => {
    setForm(EMPTY_FORM);
    setFormError(null);
    setCreateOpen(true);
  };

  const handleCreate = async (event: React.FormEvent) => {
    event.preventDefault();
    setFormError(null);
    if (!form.name.trim() || !form.displayName.trim()) {
      setFormError(t("datasets.createFailed"));
      return;
    }
    try {
      await createMutation.mutateAsync({ values: form });
      setCreateOpen(false);
      setNotice(t("datasets.createSuccess"));
      await query.refetch();
    } catch (error) {
      setFormError(toErrorMessage(error, t("datasets.createFailed")));
    }
  };

  return (
    <div className="page">
      <PageHeader
        title={t("datasets.title")}
        description={t("datasets.description")}
        actions={
          <button type="button" className="qd-button qd-button--primary" onClick={openCreate}>
            <span aria-hidden="true">＋</span> {t("datasets.create")}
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

      <section className="qd-card">
        <div className="oa-toolbar">
          <label className="oa-search">
            <span className="oa-search__icon" aria-hidden="true">⌕</span>
            <input
              type="search"
              className="qd-field oa-search__input"
              value={search}
              placeholder={t("datasets.searchPlaceholder")}
              aria-label={t("common.search")}
              onChange={(event) => setSearch(event.target.value)}
            />
          </label>
          <span className="oa-count">{t("common.total", { count: total })}</span>
        </div>

        {query.isLoading ? <LoadingBlock /> : null}
        {query.isError ? <ErrorBlock error={query.error} onRetry={() => void query.refetch()} /> : null}
        {!query.isLoading && !query.isError && datasets.length === 0 ? <EmptyBlock title={t("datasets.empty")} /> : null}

        {datasets.length > 0 ? (
          <>
            <div className="qd-table-wrap">
              <table className="qd-table oa-table">
                <thead>
                  <tr>
                    <th>{t("common.displayName")}</th>
                    <th>{t("datasets.format")}</th>
                    <th>{t("datasets.storage")}</th>
                    <th>{t("datasets.owner")}</th>
                    <th>{t("datasets.updated")}</th>
                    <th>{t("common.actions")}</th>
                  </tr>
                </thead>
                <tbody>
                  {datasets.map((dataset) => (
                    <tr key={dataset.id}>
                      <td>
                        <div className="oa-entity">
                          <span className="oa-entity__mark oa-entity__mark--dataset" aria-hidden="true">▤</span>
                          <div className="oa-entity__body">
                            <strong>{dataset.displayName}</strong>
                            <code className="oa-entity__id">{dataset.name}</code>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span className={`qd-chip ${dataset.format === "ICEBERG" ? "qd-chip--accent" : "qd-chip--outline"}`}>
                          {dataset.format}
                        </span>
                      </td>
                      <td>
                        <code className="oa-truncate" title={dataset.storageLocation}>{dataset.storageLocation}</code>
                      </td>
                      <td>{dataset.ownerId}</td>
                      <td className="oa-muted">{formatDateTime(dataset.updatedAt)}</td>
                      <td>
                        <button type="button" className="qd-button qd-button--text" onClick={() => setPreviewId(dataset.id)}>
                          {t("datasets.preview")}
                        </button>
                      </td>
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
        title={t("datasets.create")}
        onClose={() => setCreateOpen(false)}
        footer={
          <>
            <button type="button" className="qd-button qd-button--quiet" onClick={() => setCreateOpen(false)}>
              {t("common.cancel")}
            </button>
            <button type="submit" form="create-dataset-form" className="qd-button qd-button--primary" disabled={createMutation.mutation.isPending}>
              {createMutation.mutation.isPending ? t("common.loading") : t("common.create")}
            </button>
          </>
        }
      >
        <form id="create-dataset-form" className="oa-form" onSubmit={handleCreate}>
          {formError ? (
            <div className="oa-notice oa-notice--danger" role="alert">
              <div className="oa-notice__body">{formError}</div>
            </div>
          ) : null}
          <label className="oa-label">
            <span>{t("datasets.name")}</span>
            <input
              required
              className="qd-field"
              value={form.name}
              placeholder={t("datasets.namePlaceholder")}
              onChange={(event) => setForm({ ...form, name: event.target.value })}
            />
          </label>
          <label className="oa-label">
            <span>{t("datasets.displayName")}</span>
            <input
              required
              className="qd-field"
              value={form.displayName}
              placeholder={t("datasets.displayNamePlaceholder")}
              onChange={(event) => setForm({ ...form, displayName: event.target.value })}
            />
          </label>
          <label className="oa-label">
            <span>{t("datasets.format")}</span>
            <select
              className="qd-field"
              value={form.format}
              onChange={(event) => setForm({ ...form, format: event.target.value as DatasetInput["format"] })}
            >
              <option value="ICEBERG">{t("datasets.formatIceberg")}</option>
              <option value="PARQUET">{t("datasets.formatParquet")}</option>
            </select>
          </label>
          <label className="oa-label">
            <span>{t("datasets.storage")}</span>
            <input
              className="qd-field"
              value={form.storageLocation}
              placeholder={t("datasets.storagePlaceholder")}
              onChange={(event) => setForm({ ...form, storageLocation: event.target.value })}
            />
          </label>
          <label className="oa-label">
            <span>{t("common.description")}</span>
            <textarea
              rows={3}
              className="qd-field"
              value={form.description}
              placeholder={t("datasets.descriptionPlaceholder")}
              onChange={(event) => setForm({ ...form, description: event.target.value })}
            />
          </label>
        </form>
      </Modal>

      <Modal
        open={Boolean(previewId)}
        wide
        title={t("datasets.previewTitle")}
        onClose={() => setPreviewId(null)}
        footer={
          <button type="button" className="qd-button qd-button--quiet" onClick={() => setPreviewId(null)}>
            {t("datasets.selectPreview")}
          </button>
        }
      >
        {previewQuery.query.isLoading ? <LoadingBlock /> : null}
        {previewQuery.query.isError ? (
          <ErrorBlock error={previewQuery.query.error} onRetry={() => void previewQuery.query.refetch()} />
        ) : null}
        {preview ? (
          <>
            <div className="oa-inline-field">
              <span className="qd-chip qd-chip--accent">{t("datasets.rows", { count: preview.rowCount })}</span>
              <span className="qd-chip qd-chip--outline">{t("datasets.columns", { count: preview.columns.length })}</span>
            </div>
            <div className="qd-table-wrap oa-table-wrap--scroll">
              <table className="qd-table oa-table">
                <thead>
                  <tr>
                    {preview.columns.map((column) => (
                      <th key={column.name}>
                        {column.name}
                        <small className="oa-th-note">{column.type}</small>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {preview.rows.map((row, rowIndex) => (
                    <tr key={rowIndex}>
                      {preview.columns.map((column) => (
                        <td key={column.name}>{row[column.name] === null || row[column.name] === undefined ? "—" : String(row[column.name])}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        ) : null}
      </Modal>
    </div>
  );
}
