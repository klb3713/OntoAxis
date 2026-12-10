import { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  readThemePreference,
  setThemePreference,
  type ThemePreference,
} from "../theme/theme";

export function ThemeSelect() {
  const { t } = useTranslation();
  const [preference, setPreference] = useState<ThemePreference>(() => readThemePreference());

  const handleChange = (value: ThemePreference) => {
    setThemePreference(value);
    setPreference(value);
  };

  return (
    <label className="oa-locale">
      <span className="sr-only">{t("theme.label")}</span>
      <select
        className="qd-field qd-field--compact"
        aria-label={t("theme.label")}
        value={preference}
        onChange={(event) => handleChange(event.target.value as ThemePreference)}
      >
        <option value="system">{t("theme.system")}</option>
        <option value="light">{t("theme.light")}</option>
        <option value="dark">{t("theme.dark")}</option>
      </select>
    </label>
  );
}
