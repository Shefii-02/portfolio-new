import { Component, HostListener, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <nav [class.scrolled]="scrolled">
      <div class="nav-inner">
        <a routerLink="/" class="logo">
          <span class="logo-initials">MS</span>
          <span class="logo-name">Mohammed Shafeeque K M</span>
        </a>

        <div class="nav-links">
          <a href="#about" (click)="scrollTo($event,'about')">About</a>
          <a href="#projects" (click)="scrollTo($event,'projects')">Work</a>
          <a href="#contact" (click)="scrollTo($event,'contact')">Contact</a>
        </div>
      </div>
    </nav>
  `,
  styles: [`
    nav {
      position: fixed; top: 0; left: 0; right: 0; z-index: 1000;
      padding: 18px 40px;
      transition: all 0.3s ease;
    }
    nav.scrolled {
      background: rgba(17,17,16,0.95);
      backdrop-filter: blur(12px);
      border-bottom: 1px solid #2a2a28;
      padding: 12px 40px;
    }
    .nav-inner {
      display: flex; align-items: center; justify-content: space-between;
      max-width: 1400px; margin: 0 auto;
    }
    .logo { display: flex; align-items: center; gap: 10px; text-decoration: none; }
    .logo-initials {
      width: 36px; height: 36px; border-radius: 50%;
      background: #e8c96a; color: #111; display: flex;
      align-items: center; justify-content: center;
      font-family: 'Bebas Neue', sans-serif; font-size: 14px; letter-spacing: 1px;
    }
    .logo-name { font-family: 'Bebas Neue', sans-serif; font-size: 18px; color: #e8e6e0; letter-spacing: 0.5px; }
    .nav-links { display: flex; gap: 28px; align-items: center; }
    .nav-links a {
      color: #7a7870; text-decoration: none; font-size: 13px;
      transition: color 0.2s; letter-spacing: 0.3px;
    }
    .nav-links a:hover { color: #e8c96a; }
    .admin-link {
      border: 1px solid #2a2a28; padding: 5px 14px; border-radius: 2px;
      font-family: 'Space Mono', monospace; font-size: 11px !important;
      letter-spacing: 1px; text-transform: uppercase;
    }
    .admin-link:hover { border-color: #e8c96a !important; }
    .live-badge {
      display: flex; align-items: center; gap: 6px;
      font-family: 'Space Mono', monospace; font-size: 10px;
      color: #7a7870; letter-spacing: 1px; text-transform: uppercase;
    }
    .dot {
      width: 7px; height: 7px; border-radius: 50%;
      background: #555; transition: background 0.3s;
    }
    .live-badge.live { color: #4ade80; }
    .live-badge.live .dot {
      background: #4ade80;
      box-shadow: 0 0 6px #4ade80;
      animation: pulse 2s infinite;
    }
    @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.5} }
    @media (max-width: 640px) {
      nav, nav.scrolled { padding: 12px 16px; }
      .logo-name { display: none; }
      .nav-links { gap: 14px; }
    }
  `]
})
export class NavbarComponent {
  scrolled = false;
  @HostListener('window:scroll')
  onScroll() { this.scrolled = window.scrollY > 40; }

  scrollTo(e: Event, id: string) {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }
}
