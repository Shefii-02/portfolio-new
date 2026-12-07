import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="about" id="about">
      <div class="container">
        <div class="about-grid">
          <div class="about-left">
            <div class="section-tag">About Me</div>
            <h2 class="about-heading">
              Clean code is not just<br>
              <span class="accent">what runs</span>
            </h2>
            <p class="about-text">
              I'm Mohammed Shafeeque K M — a full stack and mobile developer with 7+ years of
              experience building web applications, business platforms and cross-platform apps.
              I work across PHP/Laravel, Flutter (Android &amp; iOS) and the MERN stack, with
              REST APIs, MySQL and PostgreSQL underneath.
            </p>
            <p class="about-text">
              I've delivered SaaS, CRM, ERP, POS, e-commerce, food delivery, booking and
              project-management products — connecting web and mobile frontends to backend
              services, with authentication, role-based access, third-party integrations and
              database optimisation. I collaborate with QA/DevOps, review code and mentor juniors.
            </p>
            <div class="about-cta">
              <button class="btn-primary" (click)="scrollTo('contact')">Get In Touch</button>
            </div>
          </div>

          <div class="about-right">
            <div class="skills-grid">
              <div class="skill-card" *ngFor="let s of skills">
                <div class="skill-icon">{{ s.icon }}</div>
                <div class="skill-name">{{ s.name }}</div>
                <div class="skill-desc">{{ s.desc }}</div>
              </div>
            </div>

            <div class="tools-row">
              <div class="tool-badge" *ngFor="let t of tools">{{ t }}</div>
            </div>

            <div class="exp-title">Project Domains</div>
            <div class="tools-row">
              <div class="tool-badge" *ngFor="let d of domains">{{ d }}</div>
            </div>

            <div class="exp-title">Experience</div>
            <div class="exp-item" *ngFor="let e of experience">
              <div class="exp-years">{{ e.years }}</div>
              <div>
                <div class="exp-role">{{ e.role }}</div>
                <div class="exp-co">{{ e.company }} · {{ e.place }}</div>
                <ul class="exp-points"><li *ngFor="let pt of e.points">{{ pt }}</li></ul>
              </div>
            </div>
          </div>
        </div>

        <div class="extra-grid">
          <div>
            <div class="exp-title">Education</div>
            <div class="exp-item" *ngFor="let e of education">
              <div class="exp-years">{{ e.year }}</div>
              <div><div class="exp-role">{{ e.degree }}</div><div class="exp-co">{{ e.school }}</div></div>
            </div>
          </div>
          <div>
            <div class="exp-title">Certifications &amp; Training</div>
            <div class="exp-item" *ngFor="let c of certs">
              <div><div class="exp-role">{{ c.name }}</div><div class="exp-co">{{ c.org }}</div></div>
            </div>
          </div>
          <div>
            <div class="exp-title">Languages</div>
            <div class="exp-item" *ngFor="let l of languages">
              <div class="exp-role">{{ l.name }}</div><div class="exp-co">{{ l.level }}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .about {
      padding: 100px 40px;
      background: #111110;
      border-top: 1px solid #1e1e1c;
    }
    .container { max-width: 1200px; margin: 0 auto; }
    .about-grid {
      display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: start;
    }
    .section-tag {
      font-family: 'Space Mono', monospace; font-size: 10px;
      letter-spacing: 2px; text-transform: uppercase;
      color: #e8c96a; margin-bottom: 20px;
    }
    .about-heading {
      font-family: 'Bebas Neue', sans-serif;
      font-size: clamp(40px, 5vw, 60px); line-height: 1;
      color: #e8e6e0; margin-bottom: 28px; letter-spacing: 0.5px;
    }
    .accent { color: #e8c96a; }
    .about-text { color: #9a9890; font-size: 14px; line-height: 1.8; margin-bottom: 16px; }
    .about-cta { margin-top: 32px; }
    .btn-primary {
      background: #e8c96a; color: #111; border: none;
      font-family: 'Space Mono', monospace; font-size: 11px;
      letter-spacing: 1px; text-transform: uppercase;
      padding: 14px 28px; border-radius: 2px; cursor: pointer; transition: all 0.2s;
    }
    .btn-primary:hover { background: #f0d880; transform: translateY(-2px); }

    .skills-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 20px; }
    .skill-card {
      background: #181817; border: 1px solid #2a2a28;
      padding: 20px; border-radius: 4px; transition: border-color 0.2s;
    }
    .skill-card:hover { border-color: #e8c96a; }
    .skill-icon { font-size: 22px; margin-bottom: 8px; }
    .skill-name { font-size: 13px; color: #e8e6e0; font-weight: 500; margin-bottom: 4px; }
    .skill-desc { font-size: 11px; color: #7a7870; line-height: 1.5; }

    .tools-row { display: flex; flex-wrap: wrap; gap: 8px; }
    .tool-badge {
      background: #1e1e1c; border: 1px solid #2a2a28;
      color: #9a9890; font-size: 11px; padding: 4px 12px; border-radius: 20px;
      font-family: 'Space Mono', monospace;
    }

    .exp-title {
      font-family: 'Space Mono', monospace; font-size: 10px; letter-spacing: 2px;
      text-transform: uppercase; color: #e8c96a; margin: 32px 0 12px;
    }
    .exp-item { display: flex; gap: 16px; padding: 12px 0; border-top: 1px solid #2a2a28; }
    .exp-points { margin: 8px 0 0 16px; color: #9a9890; font-size: 12px; line-height: 1.6; }
    .exp-years { font-family: 'Space Mono', monospace; font-size: 11px; color: #7a7870; min-width: 84px; }
    .exp-role { font-size: 13px; color: #e8e6e0; font-weight: 500; }
    .exp-co { font-size: 11px; color: #7a7870; margin-top: 2px; }

    .extra-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 40px; margin-top: 60px; }
    .exp-item .exp-co { margin-left: auto; }

    @media (max-width: 900px) {
      .extra-grid { grid-template-columns: 1fr; gap: 0; }
      .about-grid { grid-template-columns: 1fr; gap: 48px; }
      .about { padding: 60px 20px; }
    }
  `]
})
export class AboutComponent {
  skills = [
    { icon: '◈', name: 'PHP / Laravel', desc: 'Laravel, Livewire, CodeIgniter, REST APIs, queues, role-based access' },
    { icon: '▣', name: 'Flutter', desc: 'Cross-platform Android & iOS apps, Firebase, Google Maps SDK; Android Java' },
    { icon: '◎', name: 'MERN Stack', desc: 'React.js, Node.js, Express, JavaScript; also Vue.js, Alpine.js, jQuery' },
    { icon: '⬡', name: 'Databases', desc: 'MySQL, PostgreSQL, PL/SQL, schema design and query optimisation' }
  ];

  tools = ['Laravel', 'Flutter', 'React.js', 'Node.js', 'MySQL', 'PostgreSQL', 'Firebase', 'Tailwind CSS', 'Bootstrap', 'Stripe', 'Razorpay', 'Git', 'GitHub Actions', 'AWS', 'Azure'];

  domains = ['SaaS', 'CRM & ERP', 'POS', 'E-commerce', 'Online Learning', 'Vehicle Rental', 'Wedding Planning', 'Real Estate', 'Booking & Multi-vendor'];

  experience = [
    { years: '2024–2025', role: 'Senior PHP Laravel Developer & App Developer', company: 'Whiz Creative Tech', place: 'Bengaluru, Karnataka', points: [
      'Designed and developed scalable web application features using Laravel, REST APIs, Livewire and Vue.js.',
      'Integrated frontend and backend components into interactive, database-driven workflows.',
      'Led development of a hybrid mobile application using Flutter for Android and iOS.'] },
    { years: '2022–2024', role: 'Senior PHP Laravel Developer', company: 'Indigital Group', place: 'Manjeri, Malappuram', points: [
      'Developed and maintained Laravel modules and supported end-to-end delivery of client projects.',
      'Worked with QA and DevOps to improve deployment workflows and CI/CD using Git and GitHub Actions.',
      'Mentored junior developers, reviewed code and promoted maintainable practices.'] },
    { years: '2021–2022', role: 'PHP Developer', company: 'Apostrofo Olive Branding and Strategic Consultancy', place: 'Manjeri, Malappuram', points: [
      'Took part in project planning and sprint reviews, aligning work with client and stakeholder requirements.',
      'Improved backend performance by refactoring legacy code, adding job queues and optimising MySQL queries.'] },
    { years: '2019–2021', role: 'Junior PHP Developer', company: 'Azalea Technologies', place: 'Kottakkal, Malappuram', points: [
      'Built responsive interfaces with Tailwind CSS and Bootstrap alongside UI/UX designers.',
      'Implemented authentication, role-based access control and dynamic form processing.'] },
    { years: '2018–2019', role: 'PHP Developer Trainee', company: 'Nyeste Venture Technologies Pvt. Ltd.', place: 'Kochi, Ernakulam', points: [
      'Built foundations in PHP and MySQL while assisting seniors with modules, debugging and testing.'] }
  ];

  education = [
    { year: '2023', degree: 'M.Sc. Computer Science', school: 'Kerala University, Thiruvananthapuram' },
    { year: '2019', degree: 'B.Sc. Computer Science', school: 'University of Calicut' }
  ];

  certs = [
    { name: 'PHP Development', org: 'Finedge IT Solutions, Calicut' },
    { name: 'Advanced PHP and Full Stack Development', org: 'Nyeste Venture Technologies Pvt. Ltd., Ernakulam' },
    { name: 'Python Development and Software Testing', org: 'Aspire IT Academy, Ernakulam' },
    { name: 'PHP WordPress', org: 'Just InfoTech' }
  ];

  languages = [
    { name: 'Malayalam', level: 'Native' },
    { name: 'English', level: 'Proficient' },
    { name: 'Hindi', level: 'Intermediate' },
    { name: 'Tamil', level: 'Intermediate' }
  ];

  scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }
}
