import {
  ChangeDetectionStrategy,
  Component,
  OnInit
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-blog-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './blog-details.html',
  styleUrl: './blog-details.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BlogDetail implements OnInit {

  blog: any;

  categories = [
    { name: 'All', count: 12 },
    { name: 'Animation Tips', count: 4 },
    { name: 'Behind The Scenes', count: 3 },
    { name: 'Industry News', count: 2 },
    { name: 'Tutorials', count: 3 }
  ];

  popularPosts = [
    {
      slug: 'future-of-3d-animation',
      title: 'The Future of 3D Animation',
      date: 'May 10, 2024',
      image: 'assets/images/future.png'
    },
    {
      slug: 'character-design-process',
      title: 'Character Design Process',
      date: 'May 05, 2024',
      image: 'assets/images/Character.png'
    },
    {
      slug: 'behind-the-scenes',
      title: 'Behind The Scenes',
      date: 'May 15, 2024',
      image: 'assets/images/behind.png'
    }
  ];

  blogs: Record<string, any> = {

    '10-tips-for-stunning-animation': {
      title: '10 Tips for Stunning Animation',
      category: 'Animation Tips',
      date: 'May 20, 2024',
      image: 'assets/images/blog/featured.jpg',
      content:
        'Great animation is a combination of creativity, technique and attention to detail.'
    },

    'future-of-3d-animation': {
      title: 'The Future of 3D Animation',
      category: 'Industry News',
      date: 'May 10, 2024',
      image: 'assets/images/future.png',
      content:
        'Explore the latest trends shaping the future of 3D animation.'
    },

    'character-design-process': {
      title: 'Character Design Process',
      category: 'Tutorials',
      date: 'May 05, 2024',
      image: 'assets/images/Character.png',
      content:
        'Learn how professional artists create memorable characters.'
    },

    'behind-the-scenes': {
      title: 'Behind The Scenes',
      category: 'Production',
      date: 'May 15, 2024',
      image: 'assets/images/behind.png',
      content:
        'Discover what happens behind the scenes during animation production.'
    }
  };

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {

    this.route.paramMap.subscribe(params => {

      const slug = params.get('slug');

      if (slug && this.blogs[slug]) {
        this.blog = this.blogs[slug];
      } else {
        this.blog = this.blogs['10-tips-for-stunning-animation'];
      }

    });
  }
}