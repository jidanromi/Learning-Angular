// ============================================
// SERVICE (bagian dari MODEL layer)
// Bertugas menyediakan data & business logic
// Di MVC tradisional, ini seperti "Model" yang
// mengambil data dari database/API
// ============================================

import { Injectable } from '@angular/core';
import { Feature } from './feature.model';

@Injectable({
  providedIn: 'root'
})
export class FeaturesService {

  // Simulasi data (di real app, ini bisa dari API/database)
  getFeatures(): Feature[] {
    return [
      {
        icon: '🧩',
        title: 'Component-Based',
        description: 'Bangun UI dari komponen-komponen kecil yang reusable. Setiap komponen punya template, style, dan logikanya sendiri.',
        color: '#7c3aed'
      },
      {
        icon: '🔄',
        title: 'Two-Way Binding',
        description: 'Data di model & view selalu sinkron secara otomatis. Perubahan di satu sisi langsung terrefleksi di sisi lain.',
        color: '#ec4899'
      },
      {
        icon: '💉',
        title: 'Dependency Injection',
        description: 'Sistem bawaan untuk mengelola dependensi. Membuat kode lebih modular, testable, dan maintainable.',
        color: '#f97316'
      },
      {
        icon: '🛣️',
        title: 'Routing Bawaan',
        description: 'Navigasi antar halaman tanpa reload browser. Mendukung lazy loading, guards, dan nested routes.',
        color: '#22c55e'
      },
      {
        icon: '📘',
        title: 'TypeScript First',
        description: 'Angular dibuat dengan TypeScript. Nikmati type safety, autocomplete, dan deteksi error saat development.',
        color: '#3b82f6'
      },
      {
        icon: '⚡',
        title: 'Reactive dengan RxJS',
        description: 'Handle operasi async secara elegan. Stream data, HTTP requests, dan event handling menjadi lebih mudah.',
        color: '#eab308'
      }
    ];
  }
}
