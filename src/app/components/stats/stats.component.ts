import { Component, signal, OnInit, OnDestroy, ElementRef, ViewChild, AfterViewInit } from '@angular/core';

interface Stat {
  value: number;
  suffix: string;
  label: string;
  icon: string;
}

@Component({
  selector: 'app-stats',
  template: `
    <section class="stats" id="stats" #statsSection>
      <div class="container">
        <div class="stats-grid">
          @for (stat of stats; track stat.label; let i = $index) {
            <div class="stat-card" [id]="'stat-card-' + i">
              <div class="stat-icon">{{ stat.icon }}</div>
              <div class="stat-value">
                {{ animatedValues()[i] }}{{ stat.suffix }}
              </div>
              <div class="stat-label">{{ stat.label }}</div>
              <div class="stat-bar">
                <div class="stat-bar-fill" [style.width.%]="isVisible() ? 100 : 0"
                     [style.transition-delay]="(i * 200) + 'ms'">
                </div>
              </div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  styles: [`
    .stats {
      padding: 5rem 2rem;
      position: relative;
    }

    .stats::before {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(
        180deg,
        transparent 0%,
        rgba(124, 58, 237, 0.03) 50%,
        transparent 100%
      );
      pointer-events: none;
    }

    .container {
      max-width: 1200px;
      margin: 0 auto;
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 1.5rem;
    }

    .stat-card {
      text-align: center;
      padding: 2.5rem 1.5rem;
      background: var(--bg-card);
      border: 1px solid var(--border-color);
      border-radius: var(--radius-lg);
      position: relative;
      overflow: hidden;
      transition: all var(--transition-normal);
    }

    .stat-card:hover {
      transform: translateY(-4px);
      border-color: var(--border-hover);
      box-shadow: var(--shadow-glow);
    }

    .stat-icon {
      font-size: 2rem;
      margin-bottom: 1rem;
    }

    .stat-value {
      font-size: 2.75rem;
      font-weight: 800;
      background: var(--gradient-hero);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      margin-bottom: 0.5rem;
      letter-spacing: -0.02em;
    }

    .stat-label {
      font-size: 0.9rem;
      color: var(--text-secondary);
      font-weight: 500;
      margin-bottom: 1.25rem;
    }

    .stat-bar {
      height: 3px;
      background: rgba(255, 255, 255, 0.05);
      border-radius: 2px;
      overflow: hidden;
    }

    .stat-bar-fill {
      height: 100%;
      background: var(--gradient-hero);
      border-radius: 2px;
      transition: width 1.5s cubic-bezier(0.4, 0, 0.2, 1);
    }

    @media (max-width: 968px) {
      .stats-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media (max-width: 480px) {
      .stats-grid {
        grid-template-columns: 1fr;
      }

      .stat-value {
        font-size: 2.25rem;
      }
    }
  `]
})
export class StatsComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('statsSection') statsSection!: ElementRef;

  isVisible = signal(false);
  animatedValues = signal<number[]>([0, 0, 0, 0]);

  stats: Stat[] = [
    { value: 95, suffix: 'K+', label: 'GitHub Stars', icon: '⭐' },
    { value: 2, suffix: 'M+', label: 'Developer Aktif', icon: '👨‍💻' },
    { value: 500, suffix: 'K+', label: 'Aplikasi Dibuat', icon: '🚀' },
    { value: 17, suffix: '+', label: 'Tahun Berjalan', icon: '📅' },
  ];

  private observer!: IntersectionObserver;
  private animationFrameId: any;

  ngOnInit() {}

  ngAfterViewInit() {
    this.observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !this.isVisible()) {
          this.isVisible.set(true);
          this.animateCounters();
        }
      },
      { threshold: 0.3 }
    );

    this.observer.observe(this.statsSection.nativeElement);
  }

  ngOnDestroy() {
    this.observer?.disconnect();
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
    }
  }

  private animateCounters() {
    const duration = 2000;
    const startTime = performance.now();
    const targetValues = this.stats.map(s => s.value);

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic

      const currentValues = targetValues.map(target =>
        Math.round(target * eased)
      );

      this.animatedValues.set(currentValues);

      if (progress < 1) {
        this.animationFrameId = requestAnimationFrame(animate);
      }
    };

    this.animationFrameId = requestAnimationFrame(animate);
  }
}
