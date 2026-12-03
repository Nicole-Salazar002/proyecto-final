import { useStore } from "./store";
import { translate } from "./i18n";

export function useI18n() {
  const { state } = useStore();
  const lang = state.lang;
  const t = (text, vars) => translate(lang, text, vars);
  return { lang, t };
}
