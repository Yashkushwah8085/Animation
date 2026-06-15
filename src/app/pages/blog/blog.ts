import {
  ChangeDetectionStrategy,
  Component,
  OnInit
} from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ActivatedRoute,
  Router,
  RouterLink
} from '@angular/router';

interface BlogPost {
  id: number;
  slug: string;
  title: string;
  category: string;
  date: string;
  excerpt: string;
  image: string;
}

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './blog.html',
  styleUrl: './blog.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Blog implements OnInit {

  sidePosts: BlogPost[] = [
    {
      id: 2,
      slug: 'behind-the-scenes',
      title: 'Behind The Scenes',
      category: 'Behind The Scenes',
      date: 'May 15, 2024',
      excerpt:
        'Discover what happens behind the scenes during animation production.',
      image: 'assets/images/behind.png',
    },
    {
      id: 3,
      slug: 'future-of-3d-animation',
      title: 'The Future of 3D Animation',
      category: 'Industry News',
      date: 'May 10, 2024',
      excerpt:
        'Explore the latest trends shaping the future of 3D animation.',
      image: 'assets/images/future.png',
    },
    {
      id: 4,
      slug: 'character-design-process',
      title: 'Character Design Process',
      category: 'Tutorials',
      date: 'May 05, 2024',
      excerpt:
        'Learn how professional artists create memorable characters.',
      image: 'assets/images/Character.png',
    }
  ];

  selectedPost: BlogPost | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {

    this.route.queryParamMap.subscribe(params => {

      const slug = params.get('post');
if (!slug) {

  const savedBlog =
    localStorage.getItem('selectedBlog');

  if (savedBlog) {
    this.selectedPost = JSON.parse(savedBlog);
  }

  return;
}

      const foundPost = this.sidePosts.find(
        post => post.slug === slug
      );

      this.selectedPost = foundPost || null;
    });
  }

selectPost(post: BlogPost): void {

  this.selectedPost = post;

  localStorage.setItem(
    'selectedBlog',
    JSON.stringify(post)
  );

  this.router.navigate([], {
    relativeTo: this.route,
    queryParams: {
      post: post.slug
    },
    queryParamsHandling: 'merge'
  });
}
}