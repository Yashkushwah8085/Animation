import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

type NavItem = {
  label: string;
  path: string;
  icon: 'home' | 'about' | 'services' | 'works' | 'blog' | 'contact' | 'teams';
  exact?: boolean;
};

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
})
export class Sidebar {
  navItems: NavItem[] = [
    { label: 'Home', path: '/', icon: 'home', exact: true },
    { label: 'About', path: '/about', icon: 'about' },
    { label: 'Services', path: '/services', icon: 'services' },
    { label: 'Works', path: '/works', icon: 'works' },
    { label: 'Blog', path: '/blog', icon: 'blog' },
    { label: 'Contact', path: '/contact', icon: 'contact' },
    { label: 'Teams', path: '/teams', icon: 'teams' },
  ];
}