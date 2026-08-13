import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '../views/HomeView.vue';
import TourDetailView from '../views/TourDetailView.vue';
import NotFoundView from '../views/NotFoundView.vue';
import LegalView from '../views/LegalView.vue';
import { supportedLocales, useI18n } from '../lib/i18n';

const redirectToSpanish = (to) => ({ path: `/es${to.path}`, query: to.query, hash: to.hash });
const router = createRouter({
  history: createWebHistory(),
  scrollBehavior(to) { return to.hash ? { el: to.hash, behavior: 'smooth' } : { top: 0 }; },
  routes: [
    { path: '/', redirect: '/es' },
    { path: '/tours/:slug', redirect: redirectToSpanish },
    { path: '/privacy', redirect: '/es/privacy' }, { path: '/cookies', redirect: '/es/cookies' }, { path: '/terms', redirect: '/es/terms' },
    { path: '/:locale(es|en)', name: 'home', component: HomeView },
    { path: '/:locale(es|en)/tours/:slug', name: 'tour-detail', component: TourDetailView },
    { path: '/:locale(es|en)/:legalType(privacy|cookies|terms)', name: 'legal', component: LegalView, meta: { legalType: null } },
    { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFoundView }
  ]
});
router.beforeEach((to) => {
  const requested = to.params.locale;
  if (requested && !supportedLocales.includes(requested)) return { path: '/es' };
  if (requested) { const { setLocale } = useI18n(); setLocale(requested); }
});
export default router;
