// import { ChangeDetectionStrategy, Component } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { RouterLink } from '@angular/router';

// type Filter = {
//   label: string;
//   active?: boolean;
// };

// type WorkItem = {
//   slug: string;
//   title: string;
//   category: string;
//   image: string;
// };

// @Component({
//   selector: 'app-works',
//   standalone: true,
//   imports: [CommonModule, RouterLink],
//   templateUrl: './works.html',
//   styleUrl: './works.css',
//   changeDetection: ChangeDetectionStrategy.OnPush,
// })
// export class Works {
//   filters: Filter[] = [
//     { label: 'All', active: true },
//     { label: '2D Animation' },
//     { label: '3D Animation' },
//     { label: 'Motion Graphics' },
//     { label: 'Character Design' },
//   ];

//   works: WorkItem[] = [
//     {
//       slug: 'the-little-explorer',
//       title: 'The Little Explorer',
//       category: '3D Animation',
//       image: 'assets/images/little.png',
//     },
//     {
//       slug: 'dream-world',
//       title: 'Dream World',
//       category: '2D Animation',
//       image: 'assets/images/sunset.png',
//     },
//     {
//       slug: 'space-adventures',
//       title: 'Space Adventures',
//       category: '3D Animation',
//       image: 'assets/images/space.png',
//     },
//     {
//       slug: 'magic-forest',
//       title: 'Magic Forest',
//       category: 'Motion Graphics',
//       image: 'assets/images/green.png',
//     },
//     {
//       slug: 'cyber-city',
//       title: 'Cyber City',
//       category: '3D Animation',
//       image: 'assets/images/city.png',
//     },
//     {
//       slug: 'little-heroes',
//       title: 'Little Heroes',
//       category: 'Character Design',
//       image: 'assets/images/boys.png',
//     },
//   ];
// }

import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

type Filter = {
  label: string;
  active?: boolean;
};

type WorkItem = {
  slug: string;
  title: string;
  category: string;
  image: string;
};

@Component({
  selector: 'app-works',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './works.html',
  styleUrl: './works.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Works {
  filters: Filter[] = [
    { label: 'All', active: true },
    { label: '2D Animation' },
    { label: '3D Animation' },
    { label: 'Motion Graphics' },
    { label: 'Character Design' },
  ];

  works: WorkItem[] = [
    {
      slug: 'the-little-explorer',
      title: 'The Little Explorer',
      category: '3D Animation',
      image: 'assets/images/little.png',
    },
    {
      slug: 'dream-world',
      title: 'Dream World',
      category: '2D Animation',
      image: 'assets/images/sunset.png',
    },
    {
      slug: 'space-adventures',
      title: 'Space Adventures',
      category: '3D Animation',
      image: 'assets/images/space.png',
    },
    {
      slug: 'magic-forest',
      title: 'Magic Forest',
      category: 'Motion Graphics',
      image: 'assets/images/green.png',
    },
    {
      slug: 'cyber-city',
      title: 'Cyber City',
      category: '3D Animation',
      image: 'assets/images/city.png',
    },
    {
      slug: 'little-heroes',
      title: 'Little Heroes',
      category: 'Character Design',
      image: 'assets/images/boys.png',
    },
  ];
}