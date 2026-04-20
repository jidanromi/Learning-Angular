import { Component, signal, OnInit, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-hero',
  template: `
    <section class="hero" id="hero">
      <div class="hero-bg">
        <div class="orb orb-1"></div>
        <div class="orb orb-2"></div>
        <div class="orb orb-3"></div>
        <div class="grid-overlay"></div>
      </div>

      <div class="hero-content">
        <div class="hero-badge" id="hero-badge">
          <span class="badge-dot"></span>
          🚀 Selamat Datang di Angular
        </div>

        <h1 class="hero-title" id="hero-title">
          Bangun Aplikasi Web
          <span class="hero-gradient">Modern &amp; Powerful</span>
          dengan Angular
        </h1>

        <p class="hero-subtitle" id="hero-subtitle">
          Framework front-end dari Google untuk membangun aplikasi web yang scalable,
          performant, dan enterprise-ready. Mulai perjalanan coding-mu sekarang!
        </p>

        <div class="hero-actions">
          <a href="#features" class="btn btn-primary" id="hero-cta-start">
            <span>Mulai Belajar</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
          <a href="#stats" class="btn btn-secondary" id="hero-cta-explore">
            <span>Lihat Statistik</span>
          </a>
        </div>

        <div class="hero-techs">
          <span class="tech-label">Teknologi:</span>
          @for (tech of techs; track tech.name) {
            <span class="tech-badge">{{ tech.icon }} {{ tech.name }}</span>
          }
        </div>
      </div>

      <div class="hero-visual">
        <div class="code-window" id="hero-code-window">
          <div class="code-header">
            <div class="code-dots">
              <span class="dot dot-red"></span>
              <span class="dot dot-yellow"></span>
              <span class="dot dot-green"></span>
            </div>
            <span class="code-title">app.component.ts</span>
          </div>
          <div class="code-body">
            <div class="code-line">
              <span class="code-keyword">import</span>
              <span class="code-plain"> {{ '{' }} Component {{ '}' }} </span>
              <span class="code-keyword">from</span>
              <span class="code-string"> 'angular/core'</span><span class="code-plain">;</span>
            </div>
            <div class="code-line"></div>
            <div class="code-line">
              <span class="code-decorator">&#64;Component</span><span class="code-plain">({{ '{' }}</span>
            </div>
            <div class="code-line code-indent">
              <span class="code-prop">selector</span><span class="code-plain">: </span>
              <span class="code-string">'app-root'</span><span class="code-plain">,</span>
            </div>
            <div class="code-line code-indent">
              <span class="code-prop">template</span><span class="code-plain">: </span>
              <span class="code-string">'&lt;h1&gt;{{ '{{' }}title{{ '}}' }}&lt;/h1&gt;'</span>
            </div>
            <div class="code-line">
              <span class="code-plain">{{ '}' }})</span>
            </div>
            <div class="code-line">
              <span class="code-keyword">export class </span>
              <span class="code-class">AppComponent</span>
              <span class="code-plain"> {{ '{' }}</span>
            </div>
            <div class="code-line code-indent">
              <span class="code-plain">title = </span>
              <span class="code-string">'{{ typedText() }}'</span>
              <span class="cursor-blink">|</span>
            </div>
            <div class="code-line">
              <span class="code-plain">{{ '}' }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .hero {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
      padding: 6rem 2rem 4rem;
      overflow: hidden;
      gap: 3rem;
    }

    .hero-bg {
      position: absolute;
      inset: 0;
      z-index: 0;
    }

    .orb {
      position: absolute;
      border-radius: 50%;
      filter: blur(80px);
      opacity: 0.4;
      animation: float 8s ease-in-out infinite;
    }

    .orb-1 {
      width: 500px;
      height: 500px;
      background: var(--accent-primary);
      top: -10%;
      left: -5%;
    }

    .orb-2 {
      width: 400px;
      height: 400px;
      background: #ec4899;
      bottom: -10%;
      right: -5%;
      animation-delay: 2s;
    }

    .orb-3 {
      width: 300px;
      height: 300px;
      background: #f97316;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      animation-delay: 4s;
      opacity: 0.2;
    }

    .grid-overlay {
      position: absolute;
      inset: 0;
      background-image:
        linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px);
      background-size: 60px 60px;
    }

    @keyframes float {
      0%, 100% { transform: translate(0, 0) scale(1); }
      33% { transform: translate(30px, -30px) scale(1.05); }
      66% { transform: translate(-20px, 20px) scale(0.95); }
    }

    .hero-content {
      position: relative;
      z-index: 1;
      max-width: 600px;
      flex: 1;
    }

    .hero-badge {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.5rem 1rem;
      background: rgba(124, 58, 237, 0.15);
      border: 1px solid rgba(124, 58, 237, 0.3);
      border-radius: var(--radius-xl);
      font-size: 0.85rem;
      font-weight: 500;
      color: var(--accent-tertiary);
      margin-bottom: 1.5rem;
      animation: fadeInUp 0.6s ease forwards;
    }

    .badge-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #22c55e;
      animation: pulse 2s ease-in-out infinite;
    }

    @keyframes pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.4; }
    }

    .hero-title {
      font-size: 3.5rem;
      font-weight: 800;
      line-height: 1.1;
      margin-bottom: 1.5rem;
      letter-spacing: -0.02em;
      animation: fadeInUp 0.6s ease 0.1s forwards;
      opacity: 0;
    }

    .hero-gradient {
      display: block;
      background: var(--gradient-hero);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      background-size: 200% auto;
      animation: gradientShift 4s ease infinite;
    }

    @keyframes gradientShift {
      0%, 100% { background-position: 0% center; }
      50% { background-position: 100% center; }
    }

    .hero-subtitle {
      font-size: 1.1rem;
      color: var(--text-secondary);
      line-height: 1.7;
      margin-bottom: 2rem;
      animation: fadeInUp 0.6s ease 0.2s forwards;
      opacity: 0;
    }

    .hero-actions {
      display: flex;
      gap: 1rem;
      margin-bottom: 2.5rem;
      animation: fadeInUp 0.6s ease 0.3s forwards;
      opacity: 0;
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
      cursor: pointer;
      border: none;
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

    .btn-secondary {
      background: rgba(255, 255, 255, 0.05);
      color: var(--text-primary);
      border: 1px solid var(--border-color);
    }

    .btn-secondary:hover {
      background: rgba(255, 255, 255, 0.1);
      border-color: var(--border-hover);
      transform: translateY(-2px);
    }

    .hero-techs {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      flex-wrap: wrap;
      animation: fadeInUp 0.6s ease 0.4s forwards;
      opacity: 0;
    }

    .tech-label {
      font-size: 0.8rem;
      color: var(--text-muted);
      font-weight: 500;
    }

    .tech-badge {
      padding: 0.3rem 0.75rem;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid var(--border-color);
      border-radius: var(--radius-sm);
      font-size: 0.8rem;
      color: var(--text-secondary);
      transition: all var(--transition-fast);
    }

    .tech-badge:hover {
      border-color: var(--accent-primary);
      color: var(--accent-tertiary);
      background: rgba(124, 58, 237, 0.1);
    }

    /* Code Window */
    .hero-visual {
      position: relative;
      z-index: 1;
      flex: 1;
      max-width: 520px;
      animation: fadeInUp 0.8s ease 0.3s forwards;
      opacity: 0;
    }

    .code-window {
      background: rgba(15, 15, 25, 0.8);
      border: 1px solid var(--border-color);
      border-radius: var(--radius-lg);
      overflow: hidden;
      box-shadow: var(--shadow-lg), var(--shadow-glow);
      backdrop-filter: blur(10px);
    }

    .code-header {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 0.75rem 1rem;
      background: rgba(255, 255, 255, 0.03);
      border-bottom: 1px solid var(--border-color);
    }

    .code-dots {
      display: flex;
      gap: 6px;
    }

    .dot {
      width: 12px;
      height: 12px;
      border-radius: 50%;
    }

    .dot-red { background: #ef4444; }
    .dot-yellow { background: #f59e0b; }
    .dot-green { background: #22c55e; }

    .code-title {
      font-size: 0.8rem;
      color: var(--text-muted);
      font-family: 'Inter', monospace;
    }

    .code-body {
      padding: 1.25rem;
      font-family: 'Courier New', Consolas, monospace;
      font-size: 0.85rem;
      line-height: 1.8;
      overflow-x: auto;
    }

    .code-line {
      min-height: 1.5em;
      white-space: nowrap;
    }

    .code-indent {
      padding-left: 1.5rem;
    }

    .code-keyword { color: #c084fc; }
    .code-string { color: #34d399; }
    .code-decorator { color: #fbbf24; }
    .code-prop { color: #60a5fa; }
    .code-class { color: #f472b6; }
    .code-plain { color: var(--text-secondary); }

    .cursor-blink {
      animation: blink 1s step-end infinite;
      color: var(--accent-primary);
      font-weight: bold;
    }

    @keyframes blink {
      0%, 100% { opacity: 1; }
      50% { opacity: 0; }
    }

    @keyframes fadeInUp {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @media (max-width: 968px) {
      .hero {
        flex-direction: column;
        text-align: center;
        padding-top: 7rem;
      }

      .hero-title { font-size: 2.5rem; }

      .hero-actions { justify-content: center; }

      .hero-techs { justify-content: center; }

      .hero-visual { max-width: 100%; }
    }

    @media (max-width: 480px) {
      .hero-title { font-size: 2rem; }
      .hero-actions { flex-direction: column; }
      .btn { justify-content: center; }
    }
  `]
})
export class HeroComponent implements OnInit, OnDestroy {
  typedText = signal('');
  private fullText = 'Halo Angular!';
  private typingInterval: any;

  techs = [
    { icon: '🅰️', name: 'Angular' },
    { icon: '📘', name: 'TypeScript' },
    { icon: '⚡', name: 'RxJS' },
    { icon: '🎨', name: 'CSS3' },
  ];

  ngOnInit() {
    this.startTyping();
  }

  ngOnDestroy() {
    if (this.typingInterval) {
      clearInterval(this.typingInterval);
    }
  }

  private startTyping() {
    let i = 0;
    let forward = true;

    this.typingInterval = setInterval(() => {
      if (forward) {
        this.typedText.set(this.fullText.substring(0, i + 1));
        i++;
        if (i >= this.fullText.length) {
          forward = false;
          setTimeout(() => {
            this.typingInterval = setInterval(() => {
              this.typedText.set(this.fullText.substring(0, i));
              i--;
              if (i <= 0) {
                forward = true;
                clearInterval(this.typingInterval);
                setTimeout(() => this.startTyping(), 500);
              }
            }, 80);
          }, 2000);
          clearInterval(this.typingInterval);
        }
      }
    }, 120);
  }
}
