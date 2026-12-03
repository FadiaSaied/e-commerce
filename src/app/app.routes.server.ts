import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  // Authentication
  {
    path: 'login',
    renderMode: RenderMode.Prerender,
  },
  {
    path: 'register',
    renderMode: RenderMode.Prerender,
  },
  {
    path: 'forget',
    renderMode: RenderMode.Prerender,
  },
  {
    path: 'change',
    renderMode: RenderMode.Prerender,
  },

  // Cart & Payment
  {
    path: 'cart',
    renderMode: RenderMode.Client,
  },
  {
    path: 'checkout/:id',
    renderMode: RenderMode.Client,
  },
  {
    path: 'allorders',
    renderMode: RenderMode.Client,
  },

  // Wishlist
  {
    path: 'wishlist',
    renderMode: RenderMode.Client,
  },

  // Static / Public Pages
  {
    path: '',
    renderMode: RenderMode.Server,
  },
  {
    path: 'brands',
    renderMode: RenderMode.Server,
  },
  {
    path: 'shop/brand/:id/:slug',
    renderMode: RenderMode.Server,
  },
  {
    path: 'categories',
    renderMode: RenderMode.Server,
  },
  {
    path: 'shop/category/:id/:slug',
    renderMode: RenderMode.Server,
  },
  {
    path: 'shop',
    renderMode: RenderMode.Server,
  },
  {
    path: 'shop/:id/:slug',
    renderMode: RenderMode.Server,
  },

  // Fallback
  {
    path: '**',
    renderMode: RenderMode.Server,
  },
];
