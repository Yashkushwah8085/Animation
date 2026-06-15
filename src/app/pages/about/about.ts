import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

type Stat = {
  value: string;
  label: string;
};

type Feature = {
  text: string;
};

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './about.html',
  styleUrl: './about.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class About {
  features: Feature[] = [
    { text: 'Creative & Innovative' },
    { text: 'High-Quality Production' },
    { text: 'On-Time Delivery' },
  ];

  stats: Stat[] = [
    { value: '10+', label: 'Years Experience' },
    { value: '250+', label: 'Projects Completed' },
    { value: '120+', label: 'Happy Clients' },
    { value: '30+', label: 'Team Members' },
  ];
}