import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import { DataService } from '../../services/data.service';
import { Project, CATEGORIES } from '../../models/project.model';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <section class="projects-section" id="projects">
      <div class="container">
        <div class="section-header">
          <div class="section-tag">Portfolio</div>
          <div class="header-row">
            <h2 class="section-heading">Selected <span class="accent">Work</span></h2>
            <div class="live-count" *ngIf="newCount > 0">
              <span class="badge">+{{ newCount }} new</span>
            </div>
          </div>
        </div>

        <!-- Filter Bar -->
        <div class="filter-bar">
          <button
            *ngFor="let cat of categories"
            class="filter-btn"
            [class.active]="activeCategory === cat.key"
            (click)="setCategory(cat.key)">
            {{ cat.label }}
            <span class="cat-count">{{ getCatCount(cat.key) }}</span>
          </button>
        </div>

        <!-- Loading -->
        <div class="loading" *ngIf="loading">
          <div class="spinner"></div>
          <span>Loading projects...</span>
        </div>

        <!-- Grid -->
        <div class="grid" *ngIf="!loading">
          <div
            class="card"
            *ngFor="let p of filteredProjects; trackBy: trackById"
            [class.featured]="p.featured"
            [class.new-item]="newIds.has(p.id)"
            [routerLink]="['/projects', p.id]">

            <div class="card-thumb" [style.background]="getGradient(p)">
              <div class="card-image" *ngIf="p.image">
                <img [src]="p.image" [alt]="p.title">
              </div>
              <div class="placeholder-icon" *ngIf="!p.image">
                {{ getCategoryIcon(p.category) }}
              </div>
              <div class="featured-badge" *ngIf="p.featured">Featured</div>
            </div>

            <div class="card-body">
              <div class="card-meta">
                <span class="card-cat">{{ p.category }}</span>
                <span class="card-year">{{ p.year }}</span>
              </div>
              <h3 class="card-title">{{ p.title }}</h3>
              <p class="card-desc">{{ p.description | slice:0:90 }}...</p>
              <div class="card-tags">
                <span class="tag" *ngFor="let t of p.tags.slice(0,3)">{{ t }}</span>
              </div>
            </div>

            <div class="card-arrow">→</div>
          </div>
        </div>

        <!-- Empty State -->
        <div class="empty" *ngIf="!loading && filteredProjects.length === 0">
          <div class="empty-icon">◎</div>
          <p>No projects in this category yet.</p>
        </div>

        <!-- Real-time notification -->
        <div class="toast" *ngIf="toast" (click)="toast = null">
          <span class="toast-dot"></span>
          {{ toast }}
        </div>
      </div>
    </section>
  `,
  styles: [`
    .projects-section {
      padding: 100px 40px;
      background: #0d0d0c;
      border-top: 1px solid #1e1e1c;
    }
    .container { max-width: 1200px; margin: 0 auto; }
    .section-tag {
      font-family: 'Space Mono', monospace; font-size: 10px;
      letter-spacing: 2px; text-transform: uppercase; color: #e8c96a; margin-bottom: 12px;
    }
    .header-row { display: flex; align-items: center; gap: 16px; margin-bottom: 32px; }
    .section-heading {
      font-family: 'Bebas Neue', sans-serif;
      font-size: clamp(40px, 5vw, 60px); line-height: 1; color: #e8e6e0; letter-spacing: 0.5px;
    }
    .accent { color: #e8c96a; }
    .badge {
      background: #e8c96a; color: #111; font-size: 10px;
      font-family: 'Space Mono', monospace; padding: 4px 10px; border-radius: 20px;
      animation: fadeIn 0.3s ease;
    }

    .filter-bar {
      display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 36px;
    }
    .filter-btn {
      display: flex; align-items: center; gap: 6px;
      background: none; border: 1px solid #2a2a28; color: #7a7870;
      font-family: 'Space Mono', monospace; font-size: 10px;
      letter-spacing: 0.5px; text-transform: uppercase;
      padding: 6px 14px; border-radius: 2px; cursor: pointer; transition: all 0.2s;
    }
    .filter-btn:hover, .filter-btn.active {
      background: #e8c96a; border-color: #e8c96a; color: #111;
    }
    .cat-count {
      background: rgba(0,0,0,0.15); border-radius: 10px;
      padding: 1px 6px; font-size: 9px;
    }
    .filter-btn.active .cat-count { background: rgba(0,0,0,0.2); }

    .loading {
      display: flex; align-items: center; gap: 12px;
      color: #7a7870; padding: 60px 0;
    }
    .spinner {
      width: 20px; height: 20px; border: 2px solid #2a2a28;
      border-top-color: #e8c96a; border-radius: 50%;
      animation: spin 0.8s linear infinite;
    }
    @keyframes spin { to { transform: rotate(360deg); } }

    .grid {
      display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px;
    }
    .card {
      background: #181817; border: 1px solid #2a2a28;
      border-radius: 4px; overflow: hidden; cursor: pointer;
      transition: transform 0.3s ease, border-color 0.3s;
      text-decoration: none; color: inherit; display: block;
      animation: fadeUp 0.5s ease both;
    }
    .card:hover { transform: translateY(-4px); border-color: #3a3a38; }
    .card.featured { border-color: rgba(232,201,106,0.3); }
    .card.new-item {
      border-color: #e8c96a;
      animation: newPulse 0.6s ease, fadeUp 0.5s ease both;
    }
    @keyframes newPulse { 0%,100%{box-shadow:none} 50%{box-shadow:0 0 20px rgba(232,201,106,0.3)} }
    @keyframes fadeUp { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
    @keyframes fadeIn { from{opacity:0} to{opacity:1} }

    .card-thumb {
      height: 200px; position: relative; overflow: hidden;
      display: flex; align-items: center; justify-content: center;
    }
    .card-image { position: absolute; inset: 0; }
    .card-image img { width: 100%; height: 100%; object-fit: cover; }
    .placeholder-icon { font-size: 32px; opacity: 0.3; }
    .featured-badge {
      position: absolute; top: 12px; right: 12px;
      background: #e8c96a; color: #111;
      font-family: 'Space Mono', monospace; font-size: 9px;
      letter-spacing: 1px; text-transform: uppercase; padding: 3px 8px; border-radius: 2px;
    }

    .card-body { padding: 18px; }
    .card-meta { display: flex; justify-content: space-between; margin-bottom: 8px; }
    .card-cat {
      font-family: 'Space Mono', monospace; font-size: 9px;
      letter-spacing: 1px; text-transform: uppercase; color: #e8c96a;
    }
    .card-year { font-size: 11px; color: #555; font-family: 'Space Mono', monospace; }
    .card-title { font-size: 15px; color: #e8e6e0; margin-bottom: 8px; font-weight: 500; }
    .card-desc { font-size: 12px; color: #7a7870; line-height: 1.6; margin-bottom: 12px; }
    .card-tags { display: flex; gap: 6px; flex-wrap: wrap; }
    .tag {
      background: #222220; color: #9a9890; font-size: 10px;
      padding: 3px 8px; border-radius: 2px;
    }
    .card-arrow {
      position: absolute; top: 16px; right: 16px;
      color: #3a3a38; font-size: 16px; transition: all 0.2s;
      opacity: 0;
    }
    .card { position: relative; }
    .card:hover .card-arrow { color: #e8c96a; opacity: 1; right: 12px; }

    .empty { text-align: center; padding: 80px 0; color: #7a7870; }
    .empty-icon { font-size: 40px; margin-bottom: 16px; opacity: 0.3; }

    .toast {
      position: fixed; bottom: 24px; right: 24px;
      background: #181817; border: 1px solid #e8c96a;
      color: #e8e6e0; font-size: 13px; padding: 12px 20px;
      border-radius: 4px; display: flex; align-items: center; gap: 10px;
      cursor: pointer; z-index: 999;
      animation: slideIn 0.3s ease;
    }
    @keyframes slideIn { from{transform:translateY(20px);opacity:0} to{transform:translateY(0);opacity:1} }
    .toast-dot { width: 8px; height: 8px; border-radius: 50%; background: #4ade80; animation: pulse 2s infinite; }
    @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }

    @media (max-width: 900px) { .grid { grid-template-columns: repeat(2, 1fr); } }
    @media (max-width: 640px) {
      .projects-section { padding: 60px 20px; }
      .grid { grid-template-columns: 1fr; }
    }
  `]
})
export class ProjectsComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();

  allProjects: Project[] = [];
  filteredProjects: Project[] = [];
  categories = CATEGORIES;
  activeCategory = 'all';
  loading = true;
  newCount = 0;
  newIds = new Set<string>();
  toast: string | null = null;

  constructor(private data: DataService) {}

  ngOnInit() {
    this.data.projects$
      .pipe(takeUntil(this.destroy$))
      .subscribe(projects => {
        if (!projects) return;
        this.allProjects = projects;
        this.applyFilter();
        this.loading = false;
      });
  }

  setCategory(cat: string) {
    this.activeCategory = cat;
    this.applyFilter();
    if (cat === 'all') this.newCount = 0;
  }

  applyFilter() {
    this.filteredProjects = this.activeCategory === 'all'
      ? [...this.allProjects]
      : this.allProjects.filter(p => p.category === this.activeCategory);
  }

  getCatCount(cat: string): number {
    if (cat === 'all') return this.allProjects.length;
    return this.allProjects.filter(p => p.category === cat).length;
  }

  getCategoryIcon(cat: string): string {
    const map: Record<string, string> = {
      saas: '◈', crm: '◎', ecommerce: '⬡', booking: '▣', realestate: '⌂'
    };
    return map[cat] || '✦';
  }

  getGradient(p: Project): string {
    return `linear-gradient(135deg, ${p.color} 0%, ${p.accentColor}40 100%)`;
  }

  trackById(_: number, p: Project) { return p.id; }

  showToast(msg: string) {
    this.toast = msg;
    setTimeout(() => this.toast = null, 4000);
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
