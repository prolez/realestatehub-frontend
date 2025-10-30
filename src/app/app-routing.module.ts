import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  // Homepage
  {
    path: '',
    loadChildren: () =>
      import('./components/pages/home/home.module').then((m) => m.HomeModule),
    data: {
      title: 'Home page'
    },
  },
  // Search
  {
    path: 'les-programmes',
    loadChildren: () =>
      import('./components/pages/listingmap/listingmap.module').then(
        (m) => m.ListingmapModule
      ),
    data: {
      title: 'Search page'
    },
  },
  {
    path: 'les-programmes/:locslug/:programslug/:id',
    loadChildren: () =>
      import(
        './components/pages/listingdetail/listingdetail.module'
      ).then((m) => m.ListingdetailModule),
    data: {
      title: 'Listing Details'
    },
  },
  // Favorites
  {
    path: 'favoris',
    loadChildren: () =>
      import('./components/pages/favorites/favorites.module').then(
        (m) => m.FavoritesModule
      ),
    data: {
      title: 'Favorites page',
      breadcrumb: [
        {
          label: 'Annonces sauvegardées',
          url: '',
        },
      ],
    },
  },
  // Blog
  {
    path: 'guides-et-conseils',
    loadChildren: () =>
      import('./components/pages/bloglist/bloglist.module').then(
        (m) => m.BloglistModule
      ),
    data: {
      title: 'Guides et conseils',
      breadcrumb: [
        {
          label: 'Guides et conseils',
          url: '/guides-et-conseils',
        }
      ],
    },
  },
  {
    path: 'article/:titleslug/:id',
    loadChildren: () =>
      import('./components/pages/blogsingle/blogsingle.module').then(
        (m) => m.BlogsingleModule
      ),
    data: {
      breadcrumb: [
        {
          label: 'Blog',
          url: '/article',
        },
        {
          label: 'Blog Details',
          url: '',
        },
      ],
    },
  },
  // Pages
  {
    path: 'a-propos',
    loadChildren: () =>
      import('./components/pages/about/about.module').then(
        (m) => m.AboutModule
      ),
    data: {
      title: 'About Us',
      breadcrumb: [
        {
          label: 'About Us',
          url: '',
        },
      ],
    },
  },
  // Pages
  {
    path: 'contact',
    loadChildren: () =>
      import('./components/pages/contact/contact.module').then(
        (m) => m.ContactModule
      ),
    data: {
      title: 'Contactez nous',
      breadcrumb: [
        {
          label: 'Contactez nous',
          url: '',
        },
      ],
    },
  },
  {
    path: 'mentions-legales',
    loadChildren: () =>
      import('./components/pages/legal/legal.module').then(
        (m) => m.LegalModule
      ),
    data: {
      title: 'Mentions Légales',
      breadcrumb: [
        {
          label: 'Mentions Légales',
          url: '',
        },
      ],
    },
  },
  {
    path: 'politique-de-cookies',
    loadChildren: () =>
      import('./components/pages/cookies/cookies.module').then(
        (m) => m.CookiesModule
      ),
    data: {
      title: 'Politique de Cookies',
      breadcrumb: [
        {
          label: 'Politique de Cookies',
          url: '',
        },
      ],
    },
  },
  {
    path: 'bientot-disponible',
    loadChildren: () =>
      import('./components/pages/comingsoon/comingsoon.module').then(
        (m) => m.ComingsoonModule
      ),
    data: {
      title: 'ARRIVE BIENTÔT',
      breadcrumb: [
        {
          label: 'ARRIVE BIENTÔT',
          url: '',
        },
      ],
    },
  },
  {
    path: '**',
    loadChildren: () =>
      import('./components/pages/error/error.module').then(
        (m) => m.ErrorModule
      ),
    data: {
      title: 'Non trouvé',
      breadcrumb: [
        {
          label: 'Non trouvé',
          url: '',
        },
      ],
    },
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
