import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <footer>
      <div class="footer-inner">
        <div class="footer-brand">
          <div class="logo-initials">MS</div>
          <div>
            <div class="brand-name">Mohammed Shafeeque K M</div>
            <div class="brand-role">PHP/Laravel · Flutter · MERN</div>
          </div>
        </div>
        <div class="footer-copy">
          © {{ year }} Mohammed Shafeeque K M. All rights reserved.
        </div>
        <div class="footer-links">
          <a href="https://github.com/Shefii-02" target="_blank" rel="noopener">GitHub</a>
          <a href="https://linkedin.com/in/mohammed-shafeeque-km-7452591b3" target="_blank" rel="noopener">LinkedIn</a>
          <a href="mailto:shefii.km&#64;gmail.com">Email</a>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    footer {
      background: #0a0a09; border-top: 1px solid #1e1e1c;
      padding: 28px 40px;
    }
    .footer-inner {
      max-width: 1200px; margin: 0 auto;
      display: flex; align-items: center; justify-content: space-between;
      flex-wrap: wrap; gap: 16px;
    }
    .footer-brand { display: flex; align-items: center; gap: 12px; }
    .logo-initials {
      width: 32px; height: 32px; border-radius: 50%;
      background: #e8c96a; color: #111; display: flex; align-items: center;
      justify-content: center; font-family: 'Bebas Neue', sans-serif; font-size: 13px;
    }
    .brand-name { font-family: 'Bebas Neue', sans-serif; font-size: 16px; color: #e8e6e0; letter-spacing: 0.5px; }
    .brand-role { font-size: 10px; color: #555; }
    .footer-copy { font-size: 11px; color: #555; font-family: 'Space Mono', monospace; }
    .footer-links { display: flex; gap: 20px; }
    .footer-links a { color: #7a7870; text-decoration: none; font-size: 12px; transition: color 0.2s; }
    .footer-links a:hover { color: #e8c96a; }
    @media (max-width: 640px) { footer { padding: 20px; } }
  `]
})
export class FooterComponent {
  year = new Date().getFullYear();
}
