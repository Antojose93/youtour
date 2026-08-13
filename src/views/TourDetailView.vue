<script setup>
import { computed, ref, watchEffect } from "vue";
import { useRoute } from "vue-router";
import { business, getCategories, getTourBySlug } from "../data/tours";
import { getRefundPolicy } from "../data/refund-policy";
import { track } from "../lib/analytics";
import { useI18n } from "../lib/i18n";
import NotFoundView from "./NotFoundView.vue";
const route = useRoute();
const { locale, t, numberLocale } = useI18n();
const mapVisible = ref(false);
const tour = computed(() => getTourBySlug(route.params.slug, locale.value));
const refundPolicy = computed(() => getRefundPolicy(locale.value));
const categoryName = (id) =>
  getCategories(locale.value).find((category) => category.id === id)?.name ??
  "";
const price = (value) =>
  new Intl.NumberFormat(numberLocale.value).format(value);
const whatsappUrl = (topic) =>
  `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(`${t("whatsapp")} ${topic}`)}`;
function openMap() {
  mapVisible.value = true;
  track("view_pickup_map", {
    item_id: tour.value.id,
    item_name: tour.value.title,
  });
}
function clickWhatsapp() {
  track("whatsapp_click", { item_name: tour.value.title });
}
watchEffect(() => {
  mapVisible.value = false;
  if (tour.value)
    track("view_item", {
      items: [{ item_id: tour.value.id, item_name: tour.value.title }],
    });
});
</script>
<template>
  <main v-if="tour" class="tour-page">
    <section class="detail-hero">
      <img :src="tour.image" :alt="tour.title" />
      <div>
        <RouterLink
          class="back-link"
          :to="{
            name: 'home',
            params: { locale },
            query: { category: tour.category },
          }"
          >{{ t("detail.back") }}</RouterLink
        >
        <p class="eyebrow">{{ categoryName(tour.category) }}</p>
        <h1>{{ tour.title }}</h1>
        <p>{{ tour.longDescription }}</p>
        <a
          class="button"
          :href="whatsappUrl(tour.title)"
          target="_blank"
          rel="noopener"
          @click="clickWhatsapp"
          >{{ t("detail.availability") }}</a
        >
      </div>
    </section>
    <section class="section detail-layout">
      <div class="detail-main">
        <section>
          <h2>{{ t("detail.about") }}</h2>
          <p>{{ tour.description }}</p>
          <dl class="facts">
            <div>
              <dt>{{ t("detail.duration") }}</dt>
              <dd>{{ tour.duration }}</dd>
            </div>
            <div>
              <dt>{{ t("detail.departure") }}</dt>
              <dd>{{ tour.departure }}</dd>
            </div>
            <div>
              <dt>{{ t("catalog.adult") }}</dt>
              <dd>${{ price(tour.adultPrice) }}</dd>
            </div>
            <div>
              <dt>{{ t("catalog.child") }}</dt>
              <dd>${{ price(tour.childPrice) }}</dd>
            </div>
          </dl>
        </section>
        <section>
          <h2>{{ t("detail.itinerary") }}</h2>
          <ol class="timeline">
            <li v-for="step in tour.itinerary" :key="step">{{ step }}</li>
          </ol>
        </section>
        <section class="two-columns">
          <div>
            <h2>{{ t("detail.includes") }}</h2>
            <ul class="check-list">
              <li v-for="item in tour.includes" :key="item">{{ item }}</li>
            </ul>
          </div>
          <div>
            <h2>{{ t("detail.excludes") }}</h2>
            <ul class="muted-list">
              <li v-for="item in tour.excludes" :key="item">{{ item }}</li>
            </ul>
          </div>
        </section>
        <section class="two-columns">
          <div>
            <h2>{{ t("detail.recommendations") }}</h2>
            <ul class="check-list">
              <li v-for="item in tour.recommendations" :key="item">
                {{ item }}
              </li>
            </ul>
          </div>
          <div>
            <h2>{{ t("detail.tips") }}</h2>
            <ul class="check-list">
              <li v-for="item in tour.tips" :key="item">{{ item }}</li>
            </ul>
          </div>
        </section>
        <section>
          <h2>{{ t("detail.conditions") }}</h2>
          <ul class="muted-list">
            <li v-for="item in tour.conditions" :key="item">{{ item }}</li>
          </ul>
        </section>
      </div>
      <aside class="detail-side">
        <section class="pickup">
          <p class="eyebrow">{{ t("detail.pickup") }}</p>
          <h2>{{ tour.pickup.name }}</h2>
          <p>
            <strong>{{ tour.pickup.address }}</strong>
          </p>
          <p>{{ tour.pickup.instructions }}</p>
          <button
            v-if="!mapVisible"
            class="button"
            type="button"
            @click="openMap"
          >
            {{ t("detail.showMap") }}</button
          ><iframe
            v-else
            class="pickup-map"
            :src="tour.pickup.embedUrl"
            :title="`${t('detail.pickup')}: ${tour.pickup.name}`"
            loading="lazy"
          ></iframe
          ><a
            class="text-button map-link"
            :href="tour.pickup.directionsUrl"
            target="_blank"
            rel="noopener"
            >{{ t("detail.directions") }}</a
          >
        </section>
        <section class="refund">
          <p class="eyebrow">{{ t("detail.beforeBooking") }}</p>
          <h2>{{ refundPolicy.title }}</h2>
          <p>{{ refundPolicy.summary }}</p>
          <dl class="refund-rules">
            <div v-for="rule in refundPolicy.rules" :key="rule.window">
              <dt>{{ rule.window }}</dt>
              <dd>{{ rule.detail }}</dd>
            </div>
          </dl>
          <h3>{{ t("detail.exceptions") }}</h3>
          <ul class="muted-list">
            <li v-for="exception in refundPolicy.exceptions" :key="exception">
              {{ exception }}
            </li>
          </ul>
          <p class="policy-contact">{{ refundPolicy.contact }}</p>
        </section>
      </aside>
    </section>
  </main>
  <NotFoundView v-else />
</template>
<style scoped>
.tour-page {
  min-height: 70vh;
}
.detail-hero {
  min-height: 430px;
  background: var(--dark);
  color: #fff;
  position: relative;
  display: grid;
  align-items: end;
  overflow: hidden;
}
.detail-hero > img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.34;
}
.detail-hero:after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, #042b24e8, #042b2460);
}
.detail-hero > div {
  position: relative;
  z-index: 1;
  max-width: 1180px;
  width: 100%;
  margin: auto;
  padding: 4rem 1.25rem;
}
.detail-hero h1 {
  max-width: 750px;
  font-size: clamp(2.3rem, 5vw, 4.2rem);
  line-height: 1.05;
  letter-spacing: -0.05em;
  margin: 0.4rem 0 1rem;
}
.detail-hero p:not(.eyebrow) {
  max-width: 700px;
  color: #e6f0eb;
  font-size: 1.08rem;
}
.back-link {
  display: inline-block;
  color: #fff;
  margin-bottom: 1.8rem;
  font-weight: 700;
}
.detail-hero .eyebrow {
  color: #ffd77d;
}
.detail-layout {
  display: grid;
  grid-template-columns: minmax(0, 1.6fr) minmax(300px, 0.8fr);
  gap: 2rem;
}
.detail-main > section,
.detail-side > section {
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 1rem;
  padding: 1.5rem;
  margin-bottom: 1.2rem;
}
.detail-main h2,
.detail-side h2 {
  font-size: 1.38rem;
  letter-spacing: -0.025em;
  margin: 0.1rem 0 0.75rem;
}
.detail-main h3,
.refund h3 {
  font-size: 1rem;
  margin: 1.25rem 0 0.4rem;
}
.detail-main p,
.detail-main li,
.detail-side p,
.detail-side li {
  color: #46594f;
}
.timeline {
  padding-left: 1.4rem;
  margin: 0;
}
.timeline li {
  padding: 0.35rem 0 0.35rem 0.35rem;
}
.check-list,
.muted-list {
  padding-left: 1.25rem;
  margin: 0.3rem 0;
}
.check-list li::marker {
  content: "✓  ";
  color: var(--green);
  font-weight: 900;
}
.muted-list li::marker {
  color: var(--gold);
}
.two-columns {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
}
/* .pickup {
  position: sticky;
  top: 96px;
} */
.pickup-map {
  border: 0;
  border-radius: 0.7rem;
  width: 100%;
  height: 260px;
  margin: 0.4rem 0;
}
.map-link {
  display: inline-block;
  margin-top: 0.5rem;
  text-decoration: none;
}
.refund {
  font-size: 0.93rem;
}
.refund-rules {
  margin: 1rem 0;
}
.refund-rules div {
  padding: 0.8rem 0;
  border-top: 1px solid var(--line);
}
.refund-rules dt {
  font-weight: 800;
  color: var(--dark);
  font-size: 0.84rem;
}
.refund-rules dd {
  margin: 0.2rem 0 0;
  color: var(--muted);
}
.policy-contact {
  font-weight: 700;
}
@media (max-width: 760px) {
  .detail-layout {
    grid-template-columns: 1fr;
    padding-top: 2.5rem;
  }
  .detail-hero {
    min-height: 500px;
  }
  .detail-hero > div {
    padding: 3rem 1.25rem;
  }
  .two-columns {
    grid-template-columns: 1fr;
  }
  .pickup {
    position: static;
  }
}
</style>
