<script setup>
import { computed, nextTick, onMounted, ref } from 'vue';
import { business, categories, tours } from './data/tours';

const selectedCategory = ref('all');
const selectedTour = ref(null);
const mobileOpen = ref(false);
const consent = ref(localStorage.getItem('analytics-consent'));
const showConsent = ref(!consent.value);
const formStatus = ref('idle');
const formError = ref('');
const form = ref({ name: '', phone: '', email: '', tour: '', message: '', botField: '' });

const visibleTours = computed(() => selectedCategory.value === 'all' ? tours : tours.filter((tour) => tour.category === selectedCategory.value));
const categoryName = (id) => categories.find((category) => category.id === id)?.name ?? '';
const price = (value) => new Intl.NumberFormat('es-CO').format(value);
const whatsappUrl = (topic, details = '') => `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(`¡Hola! Quisiera información y disponibilidad sobre: ${topic}${details ? `\n\n${details}` : ''}`)}`;

function track(event, params = {}) {
  if (consent.value !== 'accepted' || !business.gaMeasurementId || !window.gtag) return;
  window.gtag('event', event, params);
}

function acceptAnalytics() {
  localStorage.setItem('analytics-consent', 'accepted');
  consent.value = 'accepted';
  showConsent.value = false;
  loadAnalytics();
}

function rejectAnalytics() {
  localStorage.setItem('analytics-consent', 'rejected');
  consent.value = 'rejected';
  showConsent.value = false;
}

function loadAnalytics() {
  if (!business.gaMeasurementId || document.querySelector('[data-ga4]')) return;
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${business.gaMeasurementId}`;
  script.dataset.ga4 = 'true';
  document.head.appendChild(script);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', business.gaMeasurementId, { anonymize_ip: true });
}

function scrollTo(id) {
  selectedTour.value = null;
  mobileOpen.value = false;
  nextTick(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }));
}

function viewTour(tour) {
  selectedTour.value = tour;
  mobileOpen.value = false;
  track('view_item', { items: [{ item_id: tour.id, item_name: tour.title }] });
  nextTick(() => document.getElementById('tour-detail')?.scrollIntoView({ behavior: 'smooth' }));
}

function selectCategory(id) {
  selectedCategory.value = id;
  track('select_content', { content_type: 'tour_category', item_id: id });
  scrollTo('tours');
}

function clickWhatsapp(topic) {
  track('whatsapp_click', { item_name: topic });
}

async function submitForm() {
  formStatus.value = 'sending';
  formError.value = '';
  const body = new URLSearchParams({
    'form-name': 'contact',
    name: form.value.name,
    phone: form.value.phone,
    email: form.value.email,
    tour: form.value.tour,
    message: form.value.message,
    'bot-field': form.value.botField
  });
  try {
    const response = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: body.toString() });
    if (!response.ok) throw new Error('Submission failed');
    formStatus.value = 'success';
    track('generate_lead', { method: 'contact_form' });
  } catch {
    formStatus.value = 'error';
    formError.value = 'No pudimos enviar tu consulta. Inténtalo de nuevo o escríbenos por WhatsApp.';
  }
}

const formWhatsappDetails = computed(() => `Nombre: ${form.value.name}\nTeléfono: ${form.value.phone}\nCorreo: ${form.value.email}\nMensaje: ${form.value.message}`);
onMounted(() => { if (consent.value === 'accepted') loadAnalytics(); });
</script>

<template>
  <header class="site-header">
    <a class="brand" href="#inicio" @click.prevent="scrollTo('inicio')"><span aria-hidden="true">✦</span> Cartagena<span>Tours</span></a>
    <button class="menu-button" type="button" :aria-expanded="mobileOpen" aria-controls="main-menu" @click="mobileOpen = !mobileOpen">Menú</button>
    <nav id="main-menu" :class="{ open: mobileOpen }" aria-label="Principal">
      <button type="button" @click="scrollTo('inicio')">Inicio</button>
      <button type="button" @click="scrollTo('tours')">Tours</button>
      <button type="button" @click="scrollTo('contacto')">Contacto</button>
      <a class="button small" :href="whatsappUrl('asesoría general')" target="_blank" rel="noopener" @click="clickWhatsapp('asesoría general')">WhatsApp</a>
    </nav>
  </header>

  <main id="inicio">
    <section class="hero">
      <img src="https://images.unsplash.com/photo-1583531352515-8884af319dc1?q=80&w=1800&auto=format&fit=crop" alt="Vista de Cartagena de Indias" />
      <div class="hero-content"><p class="eyebrow">Caribe colombiano</p><h1>Una experiencia inolvidable en Cartagena</h1><p>Islas, historia y mar Caribe. Encuentra el tour ideal y cotiza con un asesor.</p><button class="button accent" type="button" @click="scrollTo('tours')">Explorar tours</button></div>
    </section>

    <section id="tours" class="section" aria-labelledby="tours-title">
      <div class="section-heading"><p class="eyebrow">Experiencias</p><h2 id="tours-title">Tours para cada plan</h2><p>Precios por persona en pesos colombianos. Confirma disponibilidad antes de reservar.</p></div>
      <div class="filters" aria-label="Filtrar tours">
        <button type="button" :class="{ active: selectedCategory === 'all' }" @click="selectCategory('all')">Todos</button>
        <button v-for="category in categories" :key="category.id" type="button" :class="{ active: selectedCategory === category.id }" @click="selectCategory(category.id)">{{ category.name }}</button>
      </div>
      <div class="tour-grid">
        <article v-for="tour in visibleTours" :key="tour.id" class="tour-card">
          <img :src="tour.image" :alt="tour.title" loading="lazy" />
          <div class="tour-content"><p class="category">{{ categoryName(tour.category) }}</p><h3>{{ tour.title }}</h3><p>{{ tour.description }}</p><dl><div><dt>Adulto</dt><dd>${{ price(tour.adultPrice) }}</dd></div><div><dt>Niño</dt><dd>${{ price(tour.childPrice) }}</dd></div></dl><div class="card-actions"><a class="button small" :href="whatsappUrl(tour.title)" target="_blank" rel="noopener" @click="clickWhatsapp(tour.title)">Cotizar</a><button class="text-button" type="button" @click="viewTour(tour)">Ver detalle</button></div></div>
        </article>
      </div>
    </section>

    <section v-if="selectedTour" id="tour-detail" class="section detail" aria-live="polite">
      <button class="text-button" type="button" @click="selectedTour = null">← Volver al catálogo</button>
      <div class="detail-grid"><img :src="selectedTour.image" :alt="selectedTour.title" /><div><p class="eyebrow">{{ categoryName(selectedTour.category) }}</p><h2>{{ selectedTour.title }}</h2><p>{{ selectedTour.description }}</p><dl class="facts"><div><dt>Duración</dt><dd>{{ selectedTour.duration }}</dd></div><div><dt>Salida</dt><dd>{{ selectedTour.departure }}</dd></div></dl><h3>Incluye</h3><ul><li v-for="item in selectedTour.includes" :key="item">{{ item }}</li></ul><h3>Ten en cuenta</h3><ul><li v-for="item in selectedTour.excludes" :key="item">{{ item }}</li></ul><a class="button" :href="whatsappUrl(selectedTour.title)" target="_blank" rel="noopener" @click="clickWhatsapp(selectedTour.title)">Consultar disponibilidad</a></div></div>
    </section>

    <section id="contacto" class="section contact" aria-labelledby="contact-title">
      <div class="section-heading"><p class="eyebrow">Hablemos</p><h2 id="contact-title">Planea tu próxima experiencia</h2><p>Cuéntanos qué buscas y un asesor te contactará.</p></div>
      <form v-if="formStatus !== 'success'" class="contact-form" name="contact" method="POST" data-netlify="true" data-netlify-honeypot="bot-field" @submit.prevent="submitForm">
        <input type="hidden" name="form-name" value="contact" /><p class="hidden"><label>No llenar <input v-model="form.botField" name="bot-field" /></label></p>
        <label>Nombre<input v-model.trim="form.name" name="name" autocomplete="name" required maxlength="100" /></label><label>Teléfono<input v-model.trim="form.phone" name="phone" type="tel" autocomplete="tel" required maxlength="30" /></label><label>Correo electrónico<input v-model.trim="form.email" name="email" type="email" autocomplete="email" required maxlength="254" /></label><label>Tour de interés<select v-model="form.tour" name="tour"><option value="">Aún no lo sé</option><option v-for="tour in tours" :key="tour.id" :value="tour.title">{{ tour.title }}</option></select></label><label class="full">Mensaje<textarea v-model.trim="form.message" name="message" required maxlength="1500" rows="5" placeholder="Fechas, número de viajeros o dudas"></textarea></label><button class="button" type="submit" :disabled="formStatus === 'sending'">{{ formStatus === 'sending' ? 'Enviando…' : 'Enviar consulta' }}</button><p v-if="formStatus === 'error'" class="error" role="alert">{{ formError }}</p>
      </form>
      <div v-else class="form-success" role="status"><h3>¡Recibimos tu consulta!</h3><p>Un asesor se pondrá en contacto contigo. También puedes continuar ahora por WhatsApp.</p><a class="button" :href="whatsappUrl(form.tour || 'asesoría general', formWhatsappDetails)" target="_blank" rel="noopener" @click="clickWhatsapp(form.tour || 'asesoría general')">Continuar por WhatsApp</a></div>
    </section>
  </main>

  <footer><p>© {{ new Date().getFullYear() }} Cartagena Tours. Todos los derechos reservados.</p><nav aria-label="Legal"><a href="/privacy">Privacidad</a><a href="/cookies">Cookies</a><a href="/terms">Términos</a></nav></footer>
  <aside v-if="showConsent" class="consent" aria-label="Preferencias de cookies"><strong>Tu privacidad</strong><p>Usamos cookies analíticas solo si las aceptas. Consulta nuestra <a href="/cookies">política de cookies</a>.</p><div><button class="text-button" type="button" @click="rejectAnalytics">Rechazar</button><button class="button small" type="button" @click="acceptAnalytics">Aceptar analítica</button></div></aside>
</template>
