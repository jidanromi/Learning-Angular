import { Component, signal, HostListener } from '@angular/core';

@Component({
  selector: 'app-navbar',
  template: `
    <nav class="navbar" [class.scrolled]="isScrolled()">
      <div class="nav-container">
        <a href="#" class="nav-logo" id="nav-logo">
          <span class="logo-icon">⚡</span>
          <span class="logo-text">Angular<span class="logo-accent">App</span></span>
        </a>

        <ul class="nav-links" [class.active]="menuOpen()">
          <li><a href="#hero" class="nav-link" id="nav-home" (click)="closeMenu()">Home</a></li>
          <li><a href="#features" class="nav-link" id="nav-features" (click)="closeMenu()">Fitur</a></li>
          <li><a href="#stats" class="nav-link" id="nav-stats" (click)="closeMenu()">Statistik</a></li>
          <li><a href="#testimonials" class="nav-link" id="nav-testimonials" (click)="closeMenu()">Testimoni</a></li>
          <li><a href="#contact" class="nav-link nav-cta" id="nav-contact" (click)="closeMenu()">Hubungi Kami</a></li>
        </ul>

        <button class="nav-toggle" id="nav-toggle" (click)="toggleMenu()" [attr.aria-label]="menuOpen() ? 'Close menu' : 'Open menu'">
          <span class="hamburger" [class.open]="menuOpen()"></span>
        </button>
      </div>
    </nav>
  `,
  styles: [`
    .navbar {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 1000;
      padding: 1rem 0;
      transition: all var(--transition-normal);
      background: transparent;
    }

    .navbar.scrolled {
      background: rgba(10, 10, 15, 0.85);
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      border-bottom: 1px solid var(--border-color);
      padding: 0.6rem 0;
      box-shadow: var(--shadow-md);
    }

    .nav-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 2rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .nav-logo {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-size: 1.4rem;
      font-weight: 700;
      transition: transform var(--transition-fast);
    }

    .nav-logo:hover {
      transform: scale(1.05);
    }

    .logo-icon {
      font-size: 1.6rem;
      filter: drop-shadow(0 0 8px var(--accent-glow));
    }

    .logo-text {
      color: var(--text-primary);
    }

    .logo-accent {
      background: var(--gradient-hero);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .nav-links {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .nav-link {
      padding: 0.5rem 1rem;
      border-radius: var(--radius-sm);
      color: var(--text-secondary);
      font-size: 0.9rem;
      font-weight: 500;
      transition: all var(--transition-fast);
      position: relative;
    }

    .nav-link:hover {
      color: var(--text-primary);
      background: rgba(124, 58, 237, 0.1);
    }

    .nav-link.nav-cta {
      background: var(--accent-primary);
      color: white;
      padding: 0.5rem 1.25rem;
      border-radius: var(--radius-xl);
      margin-left: 0.5rem;
    }

    .nav-link.nav-cta:hover {
      background: var(--accent-secondary);
      box-shadow: 0 0 20px var(--accent-glow);
      transform: translateY(-1px);
    }

    .nav-toggle {
      display: none;
      background: none;
      border: none;
      cursor: pointer;
      padding: 0.5rem;
      z-index: 1001;
    }

    .hamburger {
      display: block;
      width: 24px;
      height: 2px;
      background: var(--text-primary);
      position: relative;
      transition: all var(--transition-fast);
    }

    .hamburger::before,
    .hamburger::after {
      content: '';
      position: absolute;
      width: 24px;
      height: 2px;
      background: var(--text-primary);
      transition: all var(--transition-fast);
    }

    .hamburger::before { top: -7px; }
    .hamburger::after { bottom: -7px; }

    .hamburger.open {
      background: transparent;
    }

    .hamburger.open::before {
      top: 0;
      transform: rotate(45deg);
    }

    .hamburger.open::after {
      bottom: 0;
      transform: rotate(-45deg);
    }

    @media (max-width: 768px) {
      .nav-toggle { display: block; }

      .nav-links {
        position: fixed;
        top: 0;
        right: -100%;
        width: 280px;
        height: 100vh;
        background: var(--bg-secondary);
        flex-direction: column;
        justify-content: center;
        gap: 1rem;
        transition: right var(--transition-normal);
        border-left: 1px solid var(--border-color);
      }

      .nav-links.active {
        right: 0;
      }

      .nav-link.nav-cta {
        margin-left: 0;
      }
    }
  `]
})
export class NavbarComponent {
  isScrolled = signal(false);
  menuOpen = signal(false);

  @HostListener('window:scroll')
  onScroll() {
    this.isScrolled.set(window.scrollY > 50);
  }

  toggleMenu() {
    this.menuOpen.update(v => !v);
  }

  closeMenu() {
    this.menuOpen.set(false);
  }
}
