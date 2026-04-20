import { Component, signal } from '@angular/core';

interface Testimonial {
  name: string;
  role: string;
  avatar: string;
  content: string;
  rating: number;
}

@Component({
  selector: 'app-testimonials',
  template: `
    <section class="testimonials" id="testimonials">
      <div class="container">
        <div class="section-header">
          <span class="section-tag" id="testimonials-tag">💬 Testimoni</span>
          <h2 class="section-title" id="testimonials-title">
            Apa Kata <span class="highlight">Developer?</span>
          </h2>
          <p class="section-subtitle">
            Pendapat para developer yang sudah menggunakan Angular
          </p>
        </div>

        <div class="testimonials-grid">
          @for (testimonial of testimonials; track testimonial.name; let i = $index) {
            <div class="testimonial-card" [id]="'testimonial-card-' + i"
                 [class.featured]="i === 1">
              <div class="card-quote">"</div>
              <p class="card-content">{{ testimonial.content }}</p>
              <div class="card-stars">
                @for (star of getStars(testimonial.rating); track $index) {
                  <span class="star">⭐</span>
                }
              </div>
              <div class="card-author">
                <div class="author-avatar">{{ testimonial.avatar }}</div>
                <div class="author-info">
                  <div class="author-name">{{ testimonial.name }}</div>
                  <div class="author-role">{{ testimonial.role }}</div>
                </div>
              </div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  styles: [`
    .testimonials {
      padding: 6rem 2rem;
      position: relative;
    }

    .container {
      max-width: 1200px;
      margin: 0 auto;
    }

    .section-header {
      text-align: center;
      margin-bottom: 4rem;
    }

    .section-tag {
      display: inline-block;
      padding: 0.4rem 1rem;
      background: rgba(124, 58, 237, 0.12);
      border: 1px solid rgba(124, 58, 237, 0.25);
      border-radius: var(--radius-xl);
      color: var(--accent-tertiary);
      font-size: 0.85rem;
      font-weight: 500;
      margin-bottom: 1rem;
    }

    .section-title {
      font-size: 2.5rem;
      font-weight: 800;
      margin-bottom: 1rem;
      letter-spacing: -0.02em;
    }

    .highlight {
      background: var(--gradient-hero);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .section-subtitle {
      color: var(--text-secondary);
      font-size: 1.05rem;
      max-width: 500px;
      margin: 0 auto;
    }

    .testimonials-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1.5rem;
      align-items: start;
    }

    .testimonial-card {
      position: relative;
      background: var(--bg-card);
      border: 1px solid var(--border-color);
      border-radius: var(--radius-lg);
      padding: 2rem;
      transition: all var(--transition-normal);
    }

    .testimonial-card:hover {
      transform: translateY(-4px);
      border-color: var(--border-hover);
      box-shadow: var(--shadow-glow);
    }

    .testimonial-card.featured {
      border-color: rgba(124, 58, 237, 0.3);
      background: linear-gradient(135deg, rgba(124, 58, 237, 0.08), rgba(236, 72, 153, 0.04));
    }

    .card-quote {
      font-size: 4rem;
      font-weight: 800;
      background: var(--gradient-hero);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      line-height: 1;
      margin-bottom: -0.5rem;
      opacity: 0.5;
    }

    .card-content {
      font-size: 0.95rem;
      color: var(--text-secondary);
      line-height: 1.7;
      margin-bottom: 1.25rem;
    }

    .card-stars {
      display: flex;
      gap: 0.15rem;
      margin-bottom: 1.25rem;
      font-size: 0.85rem;
    }

    .card-author {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding-top: 1.25rem;
      border-top: 1px solid var(--border-color);
    }

    .author-avatar {
      width: 44px;
      height: 44px;
      border-radius: 50%;
      background: linear-gradient(135deg, var(--accent-primary), #ec4899);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.25rem;
    }

    .author-name {
      font-size: 0.95rem;
      font-weight: 600;
      color: var(--text-primary);
    }

    .author-role {
      font-size: 0.8rem;
      color: var(--text-muted);
    }

    @media (max-width: 968px) {
      .testimonials-grid {
        grid-template-columns: 1fr;
        max-width: 500px;
        margin: 0 auto;
      }

      .section-title { font-size: 2rem; }
    }
  `]
})
export class TestimonialsComponent {
  testimonials: Testimonial[] = [
    {
      name: 'Budi Santoso',
      role: 'Senior Frontend Developer',
      avatar: '👨‍💻',
      content: 'Angular membantu tim kami membangun aplikasi enterprise yang scalable. Struktur yang opinionated membuat onboarding developer baru jadi lebih cepat.',
      rating: 5
    },
    {
      name: 'Sari Dewi',
      role: 'Tech Lead @ Startup',
      avatar: '👩‍💻',
      content: 'Migrasi dari AngularJS ke Angular baru benar-benar worth it. Performance meningkat drastis dan developer experience jauh lebih baik dengan TypeScript.',
      rating: 5
    },
    {
      name: 'Andi Pratama',
      role: 'Fullstack Developer',
      avatar: '🧑‍💻',
      content: 'Untuk project besar dengan tim yang banyak, Angular adalah pilihan terbaik. CLI-nya sangat membantu menjaga konsistensi kode di seluruh project.',
      rating: 4
    }
  ];

  getStars(rating: number): number[] {
    return Array(rating).fill(0);
  }
}
