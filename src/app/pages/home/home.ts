import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  brands = ['Disney', 'PIXAR', 'NETFLIX', 'Google', 'amazon', 'YouTube'];

  services = [
    {
      title: '2D Animation',
      desc: 'Classic hand-drawn and digital 2D animations.',
      accent: 'from-violet-500 to-fuchsia-500'
    },
    {
      title: '3D Animation',
      desc: 'High quality 3D animation for all industries.',
      accent: 'from-orange-500 to-amber-400'
    },
    {
      title: 'Character Design',
      desc: 'Unique characters that bring your story alive.',
      accent: 'from-emerald-500 to-green-400'
    },
    {
      title: 'Motion Graphics',
      desc: 'Stunning motion design and visual storytelling.',
      accent: 'from-indigo-500 to-cyan-400'
    },

  
  ];
}