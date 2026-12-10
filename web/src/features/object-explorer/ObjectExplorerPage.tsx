import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useList } from "@refinedev/core";
import type { ObjectRecord, ObjectType } from "../../api/types";
import { EmptyBlock, ErrorBlock, LoadingBlock } from "../../components/AsyncState";
import { PageHeader } from "../../components/PageHeader";
import { formatDateTime } from "../../lib/format";
import { useDebouncedValue } from "../../lib/useDebouncedValue";

export function ObjectExplorerPage() {
  const { t } = useTranslation();
  const [selectedTypeId, setSelectedTypeId] = useState<string>("");
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebouncedValue(search);
  const [selectedObjectId, setSelectedObjectId] = useState<string | null>(null);

  const objectTypesQuery = useList<ObjectType>({
    resource: "object-types",
    pagination: { currentPage: 1, pageSize: 100 },
    sorters: [{ field: "name", order: "asc" }],
  });
  const objectTypes = objectTypesQuery.query.data?.data ?? [];

  useEffect(() => {
    if (!selectedTypeId && objectTypes.length > 0) {
      setSelectedTypeId(objectTypes[0].id);
    }
  }, [objectTypes, selectedTypeId]);

  const activeType = objectTypes.find((item) => item.id === selectedTypeId) ?? null;

  const objectsQuery = useList<ObjectRecord>({
    resource: "objects",
    pagination: { currentPage: 1, pageSize: 100 },
    filters: [
      ...(selectedTypeId ? [{ field: "object_type_id", operator: "eq" as const, value: selectedTypeId }] : []),
      ...(debouncedSearch ? [{ field: "q", operator: "contains" as const, value: debouncedSearch }] : []),
    ],
  });
  const objects = objectsQuery.query.data?.data ?? [];
  const selectedObject = objects.find((item) => item.id === selectedObjectId) ?? null;

  useEffect(() => {
    setSelectedObjectId(null);
  }, [selectedTypeId, debouncedSearch]);

  const displayColumns = activeType?.properties.slice(0, 3) ?? [];

  const formatValue = (value: unknown): string => {
    if (value === null || value === undefined) return "—";
    if (typeof value === "object") return JSON.stringify(value);
    return String(value);
  };

  return (
    <div className="page">
      <PageHeader title={t("explorer.title")} description={t("explorer.description")} />

      <section className="qd-card">
        <div className="oa-toolbar">
          <label className="oa-inline-field">
            <span className="oa-muted">{t("explorer.selectType")}</span>
            <select
              className="qd-field qd-field--compact"
              aria-label={t("explorer.selectType")}
              value={selectedTypeId}
              onChange={(event) => setSelectedTypeId(event.target.value)}
            >
              {objectTypes.length === 0 ? <option value="">{t("explorer.chooseType")}</option> : null}
              {objectTypes.map((objectType) => (
                <option key={objectType.id} value={objectType.id}>
                  {objectType.displayName}（{objectType.name}）
                </option>
              ))}
            </select>
          </label>
          <label className="oa-search">
            <span className="oa-search__icon" aria-hidden="true">⌕</span>
            <input
              type="search"
              className="qd-field oa-search__input"
              value={search}
              placeholder={t("explorer.searchPlaceholder")}
              aria-label={t("common.search")}
              onChange={(event) => setSearch(event.target.value)}
            />
          </label>
          <span className="oa-count">{t("explorer.totalObjects", { count: objectsQuery.query.data?.total ?? 0 })}</span>
        </div>

        {objectTypesQuery.query.isLoading || objectsQuery.query.isLoading ? <LoadingBlock /> : null}
        {objectTypesQuery.query.isError ? (
          <ErrorBlock error={objectTypesQuery.query.error} onRetry={() => void objectTypesQuery.query.refetch()} />
        ) : null}
        {objectsQuery.query.isError ? (
          <ErrorBlock error={objectsQuery.query.error} onRetry={() => void objectsQuery.query.refetch()} />
        ) : null}

        {!objectsQuery.query.isLoading && !objectsQuery.query.isError ? (
          <div className="oa-split oa-split--detail">
            <div>
              {objects.length === 0 ? (
                <EmptyBlock title={t("explorer.empty")} />
              ) : (
                <div className="qd-table-wrap">
                  <table className="qd-table oa-table">
                    <thead>
                      <tr>
                        <th>{t("explorer.objectId")}</th>
                        {displayColumns.map((property) => (
                          <th key={property.id}>{property.displayName}</th>
                        ))}
                        <th>{t("explorer.version")}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {objects.map((object) => (
                        <tr
                          key={object.id}
                          className={object.id === selectedObjectId ? "is-selected" : undefined}
                          onClick={() => setSelectedObjectId(object.id)}
                        >
                          <td>
                            <button
                              type="button"
                              className="oa-row-link"
                              onClick={(event) => {
                                event.stopPropagation();
                                setSelectedObjectId(object.id);
                              }}
                            >
                              {object.id}
                            </button>
                          </td>
                          {displayColumns.map((property) => (
                            <td key={property.id}>{formatValue(object.properties[property.name])}</td>
                          ))}
                          <td><span className="qd-chip qd-chip--outline">v{object.version}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            <aside className="qd-card oa-inspector">
              {!selectedObject ? (
                <EmptyBlock title={t("explorer.selectObject")} />
              ) : (
                <>
                  <header className="oa-detail-header">
                    <div>
                      <div className="oa-detail-header__meta">
                        <span className="qd-chip qd-chip--accent">{t("explorer.detailTitle")}</span>
                      </div>
                      <h2 className="oa-detail-title">{activeType?.displayName ?? selectedObject.objectTypeId}</h2>
                      <code className="oa-entity__id">{selectedObject.id}</code>
                    </div>
                  </header>
                  <dl className="oa-meta-grid">
                    <div>
                      <dt>{t("explorer.version")}</dt>
                      <dd>v{selectedObject.version}</dd>
                    </div>
                    <div>
                      <dt>{t("explorer.updatedAt")}</dt>
                      <dd>{formatDateTime(selectedObject.updatedAt)}</dd>
                    </div>
                  </dl>
                  <div className="qd-section">
                    <h3 className="qd-section__heading">{t("explorer.properties")}</h3>
                    <div className="oa-property-list">
                      {Object.entries(selectedObject.properties).map(([key, value]) => (
                        <div className="oa-property-row" key={key}>
                          <span className="oa-property-row__key">{key}</span>
                          <span className="oa-property-row__value">{formatValue(value)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="qd-section">
                    <h3 className="qd-section__heading">{t("explorer.rawJson")}</h3>
                    <pre className="json-block">{JSON.stringify(selectedObject.properties, null, 2)}</pre>
                  </div>
                </>
              )}
            </aside>
          </div>
        ) : null}
      </section>
    </div>
  );
}
