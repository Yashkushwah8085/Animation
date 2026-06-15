import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/home/home').then(m => m.Home)
  },
   {
    path: 'about',
    loadComponent: () => import('./pages/about/about').then(m => m.About),
  },
    {
    path: 'services',
    loadComponent: () => import('./pages/service/service').then(m => m.Service),
  },
    {
    path: 'works',
    loadComponent: () => import('./pages/works/works').then(m => m.Works),
  },
     {
  path: 'works/:slug',
  loadComponent: () =>
    import('./pages/project-details/project-details').then(m => m.ProjectDetail)
},
 {
    path: 'blog',
    loadComponent: () => import('./pages/blog/blog').then(m => m.Blog),
  },
{
  path: 'blog/:slug',
  loadComponent: () =>
    import('./pages/blog-details/blog-details')
      .then(m => m.BlogDetail)
},
{
  path: 'contact',
  loadComponent: () =>
    import('./pages/contact/contact').then(m => m.Contact)
},
 {
    path: 'teams',
    loadComponent: () =>
      import('./pages/teams/teams')
        .then(m => m.TeamComponent)
  },
  {
  path: 'price',
  loadComponent: () =>
    import('./pages/price/price')
      .then(m => m.PricingComponent)
},

{
  path: '**',
  loadComponent: () =>
    import('./pages/not-found/not-found')
      .then(m => m.NotFoundComponent)
}


];