import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ContactForm } from '../../models/project.model';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section class="contact-section" id="contact">
      <div class="container">
        <div class="contact-grid">
          <div class="contact-left">
            <div class="section-tag">Get In Touch</div>
            <h2 class="section-heading">
              Let's Build<br>
              <span class="accent">Something</span><br>
              Together
            </h2>
            <p class="contact-desc">
              Open to full stack, Laravel, Flutter and MERN roles, and to
              SaaS and mobile product collaborations.
            </p>
            <div class="contact-info">
              <div class="info-item">
                <span class="info-icon">GH</span>
                <a href="https://github.com/Shefii-02" target="_blank" rel="noopener">github.com/Shefii-02</a>
              </div>
              <div class="info-item">
                <span class="info-icon">in</span>
                <a href="https://linkedin.com/in/mohammed-shafeeque-km-7452591b3" target="_blank" rel="noopener">linkedin.com/in/mohammed-shafeeque-km</a>
              </div>
              <div class="info-item">
                <span class="info-icon">&#64;</span>
                <span>shefii.km&#64;gmail.com</span>
              </div>
              <div class="info-item">
                <span class="info-icon">📍</span>
                <span>India · +91 80752 61300</span>
              </div>
            </div>
          </div>

          <div class="contact-right">
            <form class="contact-form" (ngSubmit)="submit()" #f="ngForm">
              <div class="form-row">
                <div class="form-group">
                  <label>Name *</label>
                  <input type="text" [(ngModel)]="form.name" name="name" placeholder="Your name" required>
                </div>
                <div class="form-group">
                  <label>Email *</label>
                  <input type="email" [(ngModel)]="form.email" name="email" placeholder="your@email.com" required>
                </div>
              </div>
              <div class="form-group">
                <label>Subject</label>
                <input type="text" [(ngModel)]="form.subject" name="subject" placeholder="Project inquiry">
              </div>
              <div class="form-group">
                <label>Message *</label>
                <textarea [(ngModel)]="form.message" name="message" rows="5" placeholder="Tell me about your role or project..." required></textarea>
              </div>

              <button type="submit" class="btn-submit" [disabled]="sending || !f.valid">
                <span *ngIf="!sending">Send Message →</span>
                <span *ngIf="sending">Sending...</span>
              </button>

              <div class="success-msg" *ngIf="successMsg">
                <span>✓</span> {{ successMsg }}
              </div>
              <div class="error-msg" *ngIf="errorMsg">
                <span>✗</span> {{ errorMsg }}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .contact-section {
      padding: 100px 40px;
      background: #111110;
      border-top: 1px solid #1e1e1c;
    }
    .container { max-width: 1200px; margin: 0 auto; }
    .contact-grid { display: grid; grid-template-columns: 1fr 1.2fr; gap: 80px; align-items: start; }

    .section-tag {
      font-family: 'Space Mono', monospace; font-size: 10px;
      letter-spacing: 2px; text-transform: uppercase; color: #e8c96a; margin-bottom: 16px;
    }
    .section-heading {
      font-family: 'Bebas Neue', sans-serif;
      font-size: clamp(44px, 5vw, 64px); line-height: 1; color: #e8e6e0;
      letter-spacing: 0.5px; margin-bottom: 20px;
    }
    .accent { color: #e8c96a; }
    .contact-desc { color: #9a9890; font-size: 14px; line-height: 1.8; margin-bottom: 32px; }

    .contact-info { display: flex; flex-direction: column; gap: 12px; }
    .info-item {
      display: flex; align-items: center; gap: 12px;
      color: #9a9890; font-size: 13px;
    }
    .info-icon {
      width: 32px; height: 32px; background: #1e1e1c;
      border: 1px solid #2a2a28; border-radius: 4px;
      display: flex; align-items: center; justify-content: center; font-size: 13px;
      flex-shrink: 0;
    }

    .contact-form { display: flex; flex-direction: column; gap: 16px; }
    .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
    .form-group { display: flex; flex-direction: column; gap: 6px; }
    label {
      font-family: 'Space Mono', monospace; font-size: 10px;
      letter-spacing: 1px; text-transform: uppercase; color: #7a7870;
    }
    input, textarea {
      background: #181817; border: 1px solid #2a2a28;
      color: #e8e6e0; font-family: 'DM Sans', sans-serif;
      font-size: 13px; padding: 12px 14px; border-radius: 3px;
      outline: none; transition: border-color 0.2s; resize: none;
    }
    input:focus, textarea:focus { border-color: #e8c96a; }
    input::placeholder, textarea::placeholder { color: #3a3a38; }

    .btn-submit {
      background: #e8c96a; color: #111; border: none;
      font-family: 'Space Mono', monospace; font-size: 11px;
      letter-spacing: 1px; text-transform: uppercase;
      padding: 14px 28px; border-radius: 2px; cursor: pointer; transition: all 0.2s;
      align-self: flex-start;
    }
    .btn-submit:hover:not(:disabled) { background: #f0d880; transform: translateY(-2px); }
    .btn-submit:disabled { opacity: 0.6; cursor: not-allowed; }

    .success-msg {
      display: flex; align-items: center; gap: 8px;
      color: #4ade80; font-size: 13px; padding: 12px;
      background: rgba(74,222,128,0.08); border: 1px solid rgba(74,222,128,0.2);
      border-radius: 3px;
    }
    .error-msg {
      display: flex; align-items: center; gap: 8px;
      color: #f87171; font-size: 13px; padding: 12px;
      background: rgba(248,113,113,0.08); border: 1px solid rgba(248,113,113,0.2);
      border-radius: 3px;
    }

    @media (max-width: 900px) {
      .contact-grid { grid-template-columns: 1fr; gap: 48px; }
      .contact-section { padding: 60px 20px; }
      .form-row { grid-template-columns: 1fr; }
    }
  `]
})
export class ContactComponent {
  form: ContactForm = { name: '', email: '', subject: '', message: '' };
  sending = false;
  successMsg = '';
  errorMsg = '';

    submit() {
    const body = `${this.form.message}\n\n— ${this.form.name} (${this.form.email})`;
    const subject = this.form.subject || 'Portfolio enquiry';
    window.location.href = `mailto:shefii.km@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    this.successMsg = 'Opening your email app…';
    this.form = { name: '', email: '', subject: '', message: '' };
  }
}
