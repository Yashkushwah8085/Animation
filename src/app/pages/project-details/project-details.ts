// import { ChangeDetectionStrategy, Component } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { RouterLink } from '@angular/router';

// @Component({
//   selector: 'app-project-detail',
//   standalone: true,
//   imports: [CommonModule, RouterLink],
//   templateUrl: './project-details.html',
//   styleUrl: './project-details.css',
//   changeDetection: ChangeDetectionStrategy.OnPush,
// })
// export class ProjectDetail {
//   project = {
//     title: 'Sample Project',
//     category: 'Design',
//     description: 'A brief description of the project.',
//     mainImage: 'assets/images/little.png',
//     thumbnails: [
//       'assets/images/sunset.png',
//       'assets/images/space.png'
//     ],
//     client: 'Acme Corp',
//     duration: '3 months',
//     year: '2024'
//   };
// }

import { ChangeDetectionStrategy, Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';

type ProjectData = {
  title: string;
  category: string;
  description: string;
  client: string;
  duration: string;
  year: string;
  mainImage: string;
  thumbnails: string[];
};

@Component({
  selector: 'app-project-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './project-details.html',
  styleUrl: './project-details.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectDetail implements OnInit, OnDestroy {
  private sub?: Subscription;

  project: ProjectData | undefined;

  private readonly projects: Record<string, ProjectData> = {
    'the-little-explorer': {
      title: 'The Little Explorer',
      category: '3D Animation',
      description:
        'A young adventurer sets out on a journey to discover a lost world and find magic crystals.',
      client: 'Adventure Studios',
      duration: '2:30 min',
      year: '2024',
      mainImage: 'assets/images/little.png',
      thumbnails: [
        'assets/images/little.png',
        'assets/images/sunset.png',
        'assets/images/space.png',
      ],
    },
    'dream-world': {
      title: 'Dream World',
      category: '2D Animation',
      description:
        'A colorful fantasy journey through floating islands and glowing skies.',
      client: 'Dream Lab',
      duration: '1:45 min',
      year: '2024',
      mainImage: 'assets/images/sunset.png',
      thumbnails: [
        'assets/images/sunset.png',
        'assets/images/green.png',
        'assets/images/boys.png',
      ],
    },
    'space-adventures': {
      title: 'Space Adventures',
      category: '3D Animation',
      description:
        'An astronaut explores a mysterious planet full of wonder and hidden life.',
      client: 'Orbit Films',
      duration: '2:10 min',
      year: '2024',
      mainImage: 'assets/images/space.png',
      thumbnails: [
        'assets/images/space.png',
        'assets/images/little.png',
        'assets/images/city.png',
      ],
    },
    'magic-forest': {
      title: 'Magic Forest',
      category: 'Motion Graphics',
      description:
        'A glowing forest story with a cinematic and mystical visual style.',
      client: 'Forest Creative',
      duration: '1:58 min',
      year: '2023',
      mainImage: 'assets/images/green.png',
      thumbnails: [
        'assets/images/green.png',
        'assets/images/sunset.png',
        'assets/images/boys.png',
      ],
    },
    'cyber-city': {
      title: 'Cyber City',
      category: '3D Animation',
      description:
        'A futuristic city world with neon lights, speed, and bold visual energy.',
      client: 'Neo Studio',
      duration: '2:20 min',
      year: '2024',
      mainImage: 'assets/images/city.png',
      thumbnails: [
        'assets/images/city.png',
        'assets/images/space.png',
        'assets/images/little.png',
      ],
    },
    'little-heroes': {
      title: 'Little Heroes',
      category: 'Character Design',
      description:
        'A group of animated heroes with expressive character design and story depth.',
      client: 'Hero Works',
      duration: '2:00 min',
      year: '2024',
      mainImage: 'assets/images/boys.png',
      thumbnails: [
        'assets/images/boys.png',
        'assets/images/little.png',
        'assets/images/sunset.png',
      ],
    },
  };

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.sub = this.route.paramMap.subscribe((params) => {
      const slug = params.get('slug');
      this.project = slug ? this.projects[slug] : undefined;
    });
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }
}