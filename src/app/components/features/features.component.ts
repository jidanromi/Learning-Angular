// ============================================
// CONTROLLER - Component class
// Bertugas menghubungkan Model (Service) dengan View (Template)
// Sama seperti Controller di MVC tradisional
// ============================================

import { Component, OnInit, inject } from '@angular/core';
import { Feature } from './feature.model';
import { FeaturesService } from './features.service';

@Component({
  selector: 'app-features',
  templateUrl: './features.component.html',    // ← VIEW (file terpisah)
  styleUrls: ['./features.component.css']      // ← STYLE (file terpisah)
})
export class FeaturesComponent implements OnInit {

  // Data yang akan ditampilkan di View
  features: Feature[] = [];

  // Inject Service (MODEL) ke Controller
  private featuresService = inject(FeaturesService);

  // Lifecycle: dipanggil saat komponen pertama kali dimuat
  ngOnInit(): void {
    // Ambil data dari Service (Model)
    this.features = this.featuresService.getFeatures();
  }

  // Event handler - dipanggil dari View saat user klik kartu
  onFeatureClick(feature: Feature): void {
    console.log(`Feature diklik: ${feature.title}`);
    // Di sini bisa tambah logic lain, misal buka detail page
  }
}
