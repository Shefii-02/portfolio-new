import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DataService } from '../../services/data.service';
import { Project } from '../../models/project.model';

@Component({
  selector: 'app-project-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="detail-page" *ngIf="project">
      <!-- Hero Banner -->
      <div class="detail-banner" [style.background]="getGradient()">
        <div class="banner-overlay"></div>
        <div class="banner-content">
          <a routerLink="/" class="back-link">← Back to Portfolio</a>
          <div class="detail-cat">{{ project.category }}</div>
          <h1 class="detail-title">{{ project.title }}</h1>
          <div class="detail-meta">
            <span>{{ project.client }}</span>
            <span class="sep">·</span>
            <span>{{ project.year }}</span>
          </div>
        </div>
      </div>

      <!-- Content -->
      <div class="detail-body">
        <div class="container">
          <div class="detail-grid">
            <div class="detail-main">
              <h2 class="section-label">Project Overview</h2>
              <p class="detail-desc">{{ project.description }}</p>

              <div class="tags-section">
                <h3 class="tags-label">Services</h3>
                <div class="tags-list">
                  <span class="tag" *ngFor="let t of project.tags">{{ t }}</span>
                </div>
              </div>
            </div>

            <div class="detail-sidebar">
              <div class="info-block">
                <div class="info-row">
                  <span class="info-label">Client</span>
                  <span class="info-val">{{ project.client || '—' }}</span>
                </div>
                <div class="info-row">
                  <span class="info-label">Year</span>
                  <span class="info-val">{{ project.year }}</span>
                </div>
                <div class="info-row">
                  <span class="info-label">Category</span>
                  <span class="info-val">{{ project.category }}</span>
                </div>
                <div class="info-row">
                  <span class="info-label">Featured</span>
                  <span class="info-val">{{ project.featured ? 'Yes' : 'No' }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Loading -->
    <div class="loading-page" *ngIf="!project && !error">
      <div class="spinner"></div>
    </div>

    <!-- Error -->
    <div class="error-page" *ngIf="error">
      <p>Project not found.</p>
      <a routerLink="/">← Go back</a>
    </div>
  `,
  styles: [`
    .detail-page { min-height: 100vh; }
    .detail-banner {
      min-height: 50vh; position: relative;
      display: flex; align-items: flex-end;
      padding: 100px 40px 60px;
    }
    .banner-overlay { position: absolute; inset: 0; background: rgba(0,0,0,0.5); }
    .banner-content { position: relative; z-index: 1; max-width: 800px; }
    .back-link {
      color: rgba(255,255,255,0.6); text-decoration: none; font-size: 13px;
      font-family: 'Space Mono', monospace; display: block; margin-bottom: 20px;
      transition: color 0.2s;
    }
    .back-link:hover { color: #e8c96a; }
    .detail-cat {
      font-family: 'Space Mono', monospace; font-size: 11px;
      letter-spacing: 2px; text-transform: uppercase;
      color: #e8c96a; margin-bottom: 12px;
    }
    .detail-title {
      font-family: 'Bebas Neue', sans-serif;
      font-size: clamp(40px, 6vw, 72px); color: #fff; letter-spacing: 1px;
      line-height: 1; margin-bottom: 16px;
    }
    .detail-meta { color: rgba(255,255,255,0.6); font-size: 14px; }
    .sep { margin: 0 8px; }

    .detail-body { padding: 80px 40px; background: #111110; }
    .container { max-width: 1000px; margin: 0 auto; }
    .detail-grid { display: grid; grid-template-columns: 1fr 280px; gap: 60px; }
    .section-label {
      font-family: 'Space Mono', monospace; font-size: 10px;
      letter-spacing: 2px; text-transform: uppercase;
      color: #e8c96a; margin-bottom: 20px;
    }
    .detail-desc { color: #9a9890; font-size: 15px; line-height: 1.9; margin-bottom: 40px; }

    .tags-label { font-size: 12px; color: #555; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 12px; }
    .tags-list { display: flex; flex-wrap: wrap; gap: 8px; }
    .tag {
      background: #1e1e1c; border: 1px solid #2a2a28;
      color: #9a9890; font-size: 12px; padding: 6px 14px; border-radius: 2px;
    }

    .info-block { background: #181817; border: 1px solid #2a2a28; border-radius: 4px; padding: 24px; }
    .info-row {
      display: flex; justify-content: space-between;
      padding: 12px 0; border-bottom: 1px solid #1e1e1c;
    }
    .info-row:last-child { border-bottom: none; padding-bottom: 0; }
    .info-label { font-size: 11px; color: #555; text-transform: uppercase; letter-spacing: 1px; }
    .info-val { font-size: 13px; color: #e8e6e0; text-transform: capitalize; }

    .loading-page {
      min-height: 100vh; display: flex; align-items: center; justify-content: center;
    }
    .spinner {
      width: 32px; height: 32px; border: 2px solid #2a2a28;
      border-top-color: #e8c96a; border-radius: 50%;
      animation: spin 0.8s linear infinite;
    }
    @keyframes spin { to { transform: rotate(360deg); } }

    .error-page {
      min-height: 100vh; display: flex; flex-direction: column;
      align-items: center; justify-content: center; gap: 16px; color: #7a7870;
    }
    .error-page a { color: #e8c96a; text-decoration: none; }

    @media (max-width: 768px) {
      .detail-grid { grid-template-columns: 1fr; }
      .detail-banner { padding: 80px 20px 40px; }
      .detail-body { padding: 40px 20px; }
    }
  `]
})
export class ProjectDetailComponent implements OnInit {
  project: Project | null = null;
  error = false;

  constructor(private route: ActivatedRoute, private data: DataService) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.data.getProject(id).subscribe(p => {
      if (p) this.project = p;
      else if (this.data.projects$.value) this.error = true;
    });
  }

  getGradient(): string {
    if (!this.project) return '#111';
    return `linear-gradient(135deg, ${this.project.color} 0%, ${this.project.accentColor}60 100%)`;
  }
}
