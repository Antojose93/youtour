import { computed, ref, watch } from 'vue';
import es from '../locales/es';
import en from '../locales/en';

const messages = { es, en };
const locale = ref(localStorage.getItem('site-locale') === 'en' ? 'en' : 'es');
const getPath = (object, path) => path.split('.').reduce((value, key) => value?.[key], object);
export const supportedLocales = ['es', 'en'];
export function useI18n() {
  const t = (key) => getPath(messages[locale.value], key) ?? key;
  const numberLocale = computed(() => locale.value === 'en' ? 'en-US' : 'es-CO');
  const setLocale = (value) => { locale.value = supportedLocales.includes(value) ? value : 'es'; };
  return { locale, t, setLocale, numberLocale };
}
watch(locale, (value) => { localStorage.setItem('site-locale', value); document.documentElement.lang = value === 'en' ? 'en' : 'es-CO'; });
