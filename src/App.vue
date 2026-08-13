<script setup>
import { onMounted, ref, watch } from "vue";
import { RouterLink, RouterView, useRoute, useRouter } from "vue-router";
import { business } from "./data/tours";
import { useI18n } from "./lib/i18n";           

const router = useRouter();
const route = useRoute();
const mobileOpen = ref(false);
const consent = ref(localStorage.getItem("analytics-consent"));
const showConsent = ref(!consent.value);
const { locale, t, setLocale } = useI18n();
function localizedPath(hash = "") {
  return { name: "home", params: { locale: locale.value }, hash };
}
function navigate(hash = "") {
  mobileOpen.value = false;
  router.push(localizedPath(hash));
}
function changeLanguage(event) {
  const next = event.target.value;
  setLocale(next);
  mobileOpen.value = false;
  if (route.name === "not-found") {
    router.push({ name: "home", params: { locale: next } });
    return;
  }
  router.push({
    name: route.name,
    params: { ...route.params, locale: next },
    query: route.query,
    hash: route.hash,
  });
}
function loadAnalytics() {
  if (!business.gaMeasurementId || document.querySelector("[data-ga4]")) return;
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${business.gaMeasurementId}`;
  script.dataset.ga4 = "true";
  document.head.appendChild(script);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", business.gaMeasurementId, { anonymize_ip: true });
}
function acceptAnalytics() {
  localStorage.setItem("analytics-consent", "accepted");
  consent.value = "accepted";
  showConsent.value = false;
  loadAnalytics();
}
function rejectAnalytics() {
  localStorage.setItem("analytics-consent", "rejected");
  consent.value = "rejected";
  showConsent.value = false;
}
onMounted(() => {
  if (consent.value === "accepted") loadAnalytics();
});
watch(
  locale,
  (value) => {
    document.title =
      value === "en"
        ? "Cartagena Tours | Experiences & Islands"
        : "Cartagena Tours | Experiencias e Islas";
    const description = document.querySelector('meta[name="description"]');
    if (description)
      description.content =
        value === "en"
          ? "Tours, day trips and experiences in Cartagena and the Rosario Islands. Get a quote from an advisor on WhatsApp."
          : "Tours, pasadías y experiencias en Cartagena e Islas del Rosario. Cotiza con un asesor por WhatsApp.";
  },
  { immediate: true },
);
</script>
<template>
  <header class="site-header">
    <RouterLink class="brand" :to="localizedPath()"
      ><span aria-hidden="true">✦</span> Cartagena<span>Tours</span></RouterLink
    ><button
      class="menu-button"
      type="button"
      :aria-expanded="mobileOpen"
      aria-controls="main-menu"
      @click="mobileOpen = !mobileOpen"
    >
      {{ t("nav.menu") }}
    </button>
    <nav
      id="main-menu"
      :class="{ open: mobileOpen }"
      :aria-label="t('nav.menu')"
    >
      <button type="button" @click="navigate()">{{ t("nav.home") }}</button
      ><button type="button" @click="navigate('#tours')">
        {{ t("nav.tours") }}</button
      ><button type="button" @click="navigate('#contacto')">
        {{ t("nav.contact") }}</button
      ><label class="language-picker"
        ><span class="sr-only">{{ t("nav.language") }}</span
        ><select :value="locale" @change="changeLanguage">
          <option value="es">ES</option>
          <option value="en">EN</option>
        </select></label
      ><a
        class="button small"
        :href="`https://wa.me/${business.whatsapp}`"
        target="_blank"
        rel="noopener"
        >{{ t("nav.whatsapp") }}</a
      >
    </nav>
  </header>
  <RouterView />
  <footer>
    <p>
      © {{ new Date().getFullYear() }} Cartagena Tours.
      {{
        locale === "en"
          ? "All rights reserved."
          : "Todos los derechos reservados."
      }}
    </p>
    <nav :aria-label="t('nav.language')">
      <RouterLink
        :to="{ name: 'legal', params: { locale, legalType: 'privacy' } }"
        >{{ t("legal.privacy") }}</RouterLink
      ><RouterLink
        :to="{ name: 'legal', params: { locale, legalType: 'cookies' } }"
        >{{ t("legal.cookies") }}</RouterLink
      ><RouterLink
        :to="{ name: 'legal', params: { locale, legalType: 'terms' } }"
        >{{ t("legal.terms") }}</RouterLink
      >
    </nav>
  </footer>
  <aside v-if="showConsent" class="consent" aria-label="Cookie preferences">
    <strong>{{ t("cookie.title") }}</strong>
    <p>
      {{ t("cookie.text") }}
      <RouterLink
        :to="{ name: 'legal', params: { locale, legalType: 'cookies' } }"
        >{{ t("cookie.policy") }}</RouterLink
      >.
    </p>
    <div>
      <button class="text-button" type="button" @click="rejectAnalytics">
        {{ t("cookie.reject") }}</button
      ><button class="button small" type="button" @click="acceptAnalytics">
        {{ t("cookie.accept") }}
      </button>
    </div>
  </aside>
</template>
<style scoped>
.language-picker select {
  border: 1px solid var(--line);
  background: #fff;
  border-radius: 0.5rem;
  padding: 0.42rem;
  color: var(--dark);
  font-weight: 800;
}
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
</style>
