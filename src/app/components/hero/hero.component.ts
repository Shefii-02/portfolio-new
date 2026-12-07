import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AboutComponent } from '../about/about.component';
import { ProjectsComponent } from '../projects/projects.component';
import { ContactComponent } from '../contact/contact.component';
import { DataService } from '../../services/data.service';
import { Stats } from '../../models/project.model';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule, AboutComponent, ProjectsComponent, ContactComponent],
  template: `
    <!-- HERO SECTION -->
    <section class="hero" id="hero">
      <div class="hero-bg">
        <div class="grid-lines"></div>
        <div class="glow g1"></div>
        <div class="glow g2"></div>
      </div>

      <div class="hero-content">
        <div class="hero-tag">
          <span class="dot-live"></span>
          Open to new opportunities
        </div>

        <h1 class="hero-heading">
          <span class="line l1">Building</span>
          <span class="line l2 accent">Web &amp; Mobile</span>
          <span class="line l3">Products</span>
        </h1>

        <p class="hero-sub">
          PHP / Laravel · Flutter · MERN Stack Developer<br>
          7+ years building SaaS, CRM, e-commerce &amp; mobile apps — Kerala, India
        </p>

        <div class="hero-actions">
          <button class="btn-primary" (click)="scrollTo('projects')">View Projects</button>
          <button class="btn-ghost" (click)="scrollTo('contact')">Get In Touch</button>
        </div>

        <div class="hero-stats" *ngIf="stats">
          <div class="stat" *ngFor="let s of statItems">
            <span class="stat-num">{{ s.value }}</span>
            <span class="stat-label">{{ s.label }}</span>
          </div>
        </div>
      </div>

      <div class="hero-scroll-hint" (click)="scrollTo('about')">
        <div class="scroll-line"></div>
        <span>Scroll</span>
      </div>
    </section>

    <!-- ABOUT, PROJECTS, CONTACT -->
    <app-about id="about" />
    <app-projects id="projects" />
    <app-contact id="contact" />
  `,
  styles: [`
    .hero {
      min-height: 100vh;
      display: flex; align-items: center; justify-content: center;
      position: relative; overflow: hidden;
      padding: 100px 40px 60px;
    }
    .hero-bg { position: absolute; inset: 0; z-index: 0; }
    .grid-lines {
      position: absolute; inset: 0;
      background-image:
        linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px);
      background-size: 60px 60px;
    }
    .glow {
      position: absolute; border-radius: 50%;
      filter: blur(80px); opacity: 0.12;
    }
    .g1 {
      width: 600px; height: 600px;
      background: #e8c96a;
      top: -200px; right: -200px;
      animation: drift1 8s ease-in-out infinite alternate;
    }
    .g2 {
      width: 400px; height: 400px;
      background: #d45f2e;
      bottom: -100px; left: -100px;
      animation: drift2 10s ease-in-out infinite alternate;
    }
    @keyframes drift1 { to { transform: translate(40px, 60px); } }
    @keyframes drift2 { to { transform: translate(-30px, -50px); } }

    .hero-content {
      position: relative; z-index: 1;
      max-width: 800px; width: 100%;
      margin: 0 auto; text-align: center;
    }
    .hero-tag {
      display: inline-flex; align-items: center; gap: 8px;
      background: rgba(232,201,106,0.08); border: 1px solid rgba(232,201,106,0.25);
      color: #e8c96a; font-size: 11px; letter-spacing: 1.5px;
      text-transform: uppercase; padding: 6px 16px; border-radius: 20px;
      margin-bottom: 32px; font-family: 'Space Mono', monospace;
      animation: fadeUp 0.6s ease both;
    }
    .dot-live {
      width: 6px; height: 6px; border-radius: 50%;
      background: #4ade80; animation: pulse 2s infinite;
    }
    @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }

    .hero-heading {
      font-family: 'Bebas Neue', sans-serif;
      font-size: clamp(64px, 10vw, 120px);
      line-height: 0.95; letter-spacing: 1px;
      margin-bottom: 24px; display: flex; flex-direction: column;
    }
    .line { display: block; }
    .l1 { animation: fadeUp 0.6s 0.1s ease both; }
    .l2 { animation: fadeUp 0.6s 0.2s ease both; }
    .l3 { animation: fadeUp 0.6s 0.3s ease both; }
    .accent { color: #e8c96a; }

    .hero-sub {
      color: #7a7870; font-size: 14px; line-height: 1.8;
      margin-bottom: 36px;
      animation: fadeUp 0.6s 0.4s ease both;
    }
    .hero-actions {
      display: flex; gap: 14px; justify-content: center;
      margin-bottom: 56px;
      animation: fadeUp 0.6s 0.5s ease both;
    }
    .btn-primary {
      background: #e8c96a; color: #111; border: none;
      font-family: 'Space Mono', monospace; font-size: 11px;
      letter-spacing: 1px; text-transform: uppercase;
      padding: 14px 28px; border-radius: 2px; cursor: pointer;
      transition: all 0.2s;
    }
    .btn-primary:hover { background: #f0d880; transform: translateY(-2px); }
    .btn-ghost {
      background: none; border: 1px solid #3a3a38; color: #e8e6e0;
      font-family: 'Space Mono', monospace; font-size: 11px;
      letter-spacing: 1px; text-transform: uppercase;
      padding: 14px 28px; border-radius: 2px; cursor: pointer;
      transition: all 0.2s;
    }
    .btn-ghost:hover { border-color: #e8c96a; color: #e8c96a; transform: translateY(-2px); }

    .hero-stats {
      display: flex; gap: 40px; justify-content: center;
      padding-top: 32px; border-top: 1px solid #2a2a28;
      animation: fadeUp 0.6s 0.6s ease both;
    }
    .stat { display: flex; flex-direction: column; gap: 4px; }
    .stat-num {
      font-family: 'Bebas Neue', sans-serif; font-size: 36px;
      color: #e8c96a; letter-spacing: 1px; line-height: 1;
    }
    .stat-label { font-size: 10px; color: #7a7870; letter-spacing: 1px; text-transform: uppercase; }

    .hero-scroll-hint {
      position: absolute; bottom: 32px; left: 50%;
      transform: translateX(-50%);
      display: flex; flex-direction: column; align-items: center; gap: 8px;
      cursor: pointer; color: #7a7870; font-size: 10px;
      letter-spacing: 2px; text-transform: uppercase;
      font-family: 'Space Mono', monospace;
      animation: fadeUp 1s 1s ease both;
    }
    .scroll-line {
      width: 1px; height: 40px; background: linear-gradient(to bottom, #e8c96a, transparent);
      animation: scrollPulse 2s ease-in-out infinite;
    }
    @keyframes scrollPulse { 0%,100%{opacity:1;transform:scaleY(1)} 50%{opacity:0.4;transform:scaleY(0.5)} }
    @keyframes fadeUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }

    @media (max-width: 640px) {
      .hero { padding: 80px 20px 40px; }
      .hero-stats { gap: 20px; }
      .hero-actions { flex-direction: column; align-items: center; }
    }
  `]
})
export class HeroComponent implements OnInit {
  stats: Stats | null = null;
  statItems: { value: string; label: string }[] = [];

  constructor(private data: DataService) {}

  ngOnInit() {
    this.data.stats$.subscribe(s => {
      if (!s) return;
      this.stats = s;
      this.statItems = [
        { value: s.totalProjects.toString() + '+', label: 'Projects' },
        { value: Object.keys(s.categories).length.toString(), label: 'Categories' },
        { value: '7+', label: 'Years Exp.' },
        { value: '5', label: 'Companies' }
      ];
    });
  }

  scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }
}
