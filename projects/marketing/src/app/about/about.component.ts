import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css',
})
export class AboutComponent {
  values = [
    { icon:'leaf', title:'Body-Safe Formulas', desc:'Every XYRAA product is developed with NAFDAC guidelines in mind, using ingredients that are gentle, tested and safe.' },
    { icon:'lock', title:'Privacy First', desc:'100% discreet packaging with no brand markings — your privacy is our highest priority.' },
    { icon:'heart', title:'Dignity & Wellness', desc:'We believe intimate wellness should be accessible, judgment-free and elevated for everyone.' },
    { icon:'globe', title:'Made for Nigeria', desc:'Formulated for Nigerian skin tones, preferences and climate — wellness that truly fits your life.' },
  ];

  milestones = [
    { year:'2020', event:'XYRAA founded in Lagos by Crave Lab Cosmetics Limited' },
    { year:'2021', event:'NAFDAC registration of first product line completed' },
    { year:'2022', event:'Nationwide distribution launched across 15 states' },
    { year:'2023', event:'Personal lubricant line expanded — 50,000 units sold' },
    { year:'2024', event:'Partner programme launched with 200+ distributors' },
    { year:'2025', event:'XYRAA Premium Reimagined — complete product portfolio rebrand' },
  ];
}
