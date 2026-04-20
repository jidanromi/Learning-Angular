import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  template: `
    <footer class="footer" id="contact">
      <div class="container">
        <div class="footer-cta">
          <h2 class="cta-title" id="footer-cta-title">
            Siap Mulai Belajar <span class="highlight">Angular?</span>
          </h2>
          <p class="cta-subtitle">
            Bergabung dengan jutaan developer di seluruh dunia yang sudah menggunakan Angular.
          </p>
          <a href="https://www.instagram.com/ternak.code/" target="_blank" class="btn btn-primary" id="footer-cta-btn">
            <span>Kunjungi Ternak.code</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M7 17L17 7M17 7H7M17 7v10"/>
            </svg>
          </a>
        </div>

        <div class="footer-grid">
          <div class="footer-brand">
            <div class="brand-logo">
              <span class="logo-icon">⚡</span>
              <span class="logo-text">Angular<span class="logo-accent">App</span></span>
            </div>
            <p class="brand-desc">
              Contoh tampilan modern yang dibuat menggunakan Angular Framework sebagai media belajar.
            </p>
          </div>

          <div class="footer-links">
            <h4 class="links-title">Resources</h4>
            <ul>
              <li><a href="https://angular.dev/tutorials" target="_blank">Tutorial</a></li>
              <li><a href="https://angular.dev/guide" target="_blank">Documentation</a></li>
              <li><a href="https://angular.dev/cli" target="_blank">Angular CLI</a></li>
              <li><a href="https://blog.angular.dev" target="_blank">Blog</a></li>
            </ul>
          </div>

          <div class="footer-links">
            <h4 class="links-title">Komunitas</h4>
            <ul>
              <li><a href="https://github.com/angular/angular" target="_blank">GitHub</a></li>
              <li><a href="https://discord.gg/angular" target="_blank">Discord</a></li>
              <li><a href="https://stackoverflow.com/questions/tagged/angular" target="_blank">Stack Overflow</a></li>
              <li><a href="https://twitter.com/angular" target="_blank">Twitter / X</a></li>
            </ul>
          </div>

          <div class="footer-links">
            <h4 class="links-title">Ecosystem</h4>
            <ul>
              <li><a href="https://material.angular.io" target="_blank">Angular Material</a></li>
              <li><a href="https://ngrx.io" target="_blank">NgRx</a></li>
              <li><a href="https://rxjs.dev" target="_blank">RxJS</a></li>
              <li><a href="https://nx.dev" target="_blank">Nx Workspace</a></li>
            </ul>
          </div>
        </div>

        <div class="footer-bottom">
          <p class="copyright">
            © 2026 Belajar Angular.
          </p>
          <div class="footer-socials">
            <a href="#" class="social-link" aria-label="GitHub">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
            </a>
            <a href="#" class="social-link" aria-label="Twitter">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    .footer {
      padding: 0 2rem 2rem;
      position: relative;
    }

    .container {
      max-width: 1200px;
      margin: 0 auto;
    }

    /* CTA Section */
    .footer-cta {
      text-align: center;
      padding: 4rem 2rem;
      background: linear-gradient(135deg, rgba(124, 58, 237, 0.12), rgba(236, 72, 153, 0.08));
      border: 1px solid rgba(124, 58, 237, 0.2);
      border-radius: var(--radius-xl);
      margin-bottom: 4rem;
      position: relative;
      overflow: hidden;
    }

    .footer-cta::before {
      content: '';
      position: absolute;
      top: -50%;
      left: -50%;
      width: 200%;
      height: 200%;
      background: radial-gradient(circle, rgba(124, 58, 237, 0.05) 0%, transparent 60%);
      animation: rotateSlow 20s linear infinite;
    }

    @keyframes rotateSlow {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }

    .cta-title {
      font-size: 2.25rem;
      font-weight: 800;
      margin-bottom: 1rem;
      position: relative;
      letter-spacing: -0.02em;
    }

    .highlight {
      background: var(--gradient-hero);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .cta-subtitle {
      color: var(--text-secondary);
      font-size: 1.05rem;
      margin-bottom: 2rem;
      position: relative;
    }

    .btn {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.85rem 1.75rem;
      border-radius: var(--radius-xl);
      font-size: 0.95rem;
      font-weight: 600;
      transition: all var(--transition-normal);
      position: relative;
    }

    .btn-primary {
      background: var(--accent-primary);
      color: white;
      box-shadow: 0 4px 20px var(--accent-glow);
    }

    .btn-primary:hover {
      background: var(--accent-secondary);
      box-shadow: 0 8px 30px rgba(124, 58, 237, 0.4);
      transform: translateY(-2px);
    }

    /* Footer Grid */
    .footer-grid {
      display: grid;
      grid-template-columns: 1.5fr 1fr 1fr 1fr;
      gap: 2rem;
      padding-bottom: 3rem;
      border-bottom: 1px solid var(--border-color);
      margin-bottom: 2rem;
    }

    .brand-logo {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-size: 1.3rem;
      font-weight: 700;
      margin-bottom: 1rem;
    }

    .logo-icon { font-size: 1.5rem; }

    .logo-accent {
      background: var(--gradient-hero);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .brand-desc {
      font-size: 0.9rem;
      color: var(--text-secondary);
      line-height: 1.6;
    }

    .links-title {
      font-size: 0.9rem;
      font-weight: 600;
      color: var(--text-primary);
      margin-bottom: 1.25rem;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }

    .footer-links ul {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }

    .footer-links a {
      font-size: 0.9rem;
      color: var(--text-secondary);
      transition: all var(--transition-fast);
    }

    .footer-links a:hover {
      color: var(--accent-tertiary);
      padding-left: 4px;
    }

    /* Footer Bottom */
    .footer-bottom {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .copyright {
      font-size: 0.85rem;
      color: var(--text-muted);
    }

    .footer-socials {
      display: flex;
      gap: 0.75rem;
    }

    .social-link {
      width: 36px;
      height: 36px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.05);
      color: var(--text-secondary);
      transition: all var(--transition-fast);
    }

    .social-link:hover {
      background: var(--accent-primary);
      color: white;
      transform: translateY(-2px);
    }

    @media (max-width: 768px) {
      .footer-grid {
        grid-template-columns: 1fr 1fr;
        gap: 2rem;
      }

      .footer-brand {
        grid-column: span 2;
      }

      .cta-title { font-size: 1.75rem; }

      .footer-bottom {
        flex-direction: column;
        gap: 1rem;
        text-align: center;
      }
    }

    @media (max-width: 480px) {
      .footer-grid {
        grid-template-columns: 1fr;
      }

      .footer-brand {
        grid-column: span 1;
      }
    }
  `]
})
export class FooterComponent { }
