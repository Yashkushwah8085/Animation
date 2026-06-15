import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

type ServiceItem = {
  title: string;
  description: string;
  badgeClass: string;
  icon: string;
};

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './service.html',
  styleUrl: './service.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Service {
  services: ServiceItem[] = [
    {
      title: '2D Animation',
      description: 'Engaging 2D animations that connect and inspire.',
      badgeClass: 'from-violet-600 to-indigo-500',
      icon: '◆',
    },
    {
      title: '3D Animation',
      description: 'High-end 3D animation with stunning visuals.',
      badgeClass: 'from-orange-500 to-amber-400',
      icon: '⬢',
    },
    {
      title: 'Character Design',
      description: 'Memorable characters designed with detail.',
      badgeClass: 'from-emerald-500 to-green-400',
      icon: '✦',
    },
    {
      title: 'Motion Graphics',
      description: 'Dynamic motion graphics that tell your story.',
      badgeClass: 'from-indigo-500 to-violet-500',
      icon: '◈',
    },
    {
      title: 'Storyboarding',
      description: 'Visual storytelling that brings clarity.',
      badgeClass: 'from-fuchsia-500 to-pink-500',
      icon: '▣',
    },
    {
      title: 'Explainer Videos',
      description: 'Simplify your message with explainer videos.',
      badgeClass: 'from-cyan-500 to-sky-400',
      icon: '◉',
    },
  ];
}