import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Ebike } from '../models/ebike.model';
import { EbikeService } from '../services/ebike.service';
// import { MOCK_EBIKES } from '../mock-ebikes';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-overview',
  templateUrl: './overview.component.html',
  styleUrls: ['./overview.component.css'],
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule],
  changeDetection: ChangeDetectionStrategy.Default
})
export class OverviewComponent implements OnInit {
  ebikes: Ebike[] = [];

  constructor(private router: Router, private ebikeService: EbikeService) {}

  ngOnInit(): void {
    this.ebikeService.getAll().subscribe({
      next: (data) => {
        this.ebikes = data;
        console.log('Ebike array:', this.ebikes);
      },
      error: (error) => {
        console.error('Error loading ebikes:', error);
        // LEGACY FALLBACK: Use mock data on error
        // this.ebikes = MOCK_EBIKES;
      }
    });
  }

  viewDetails(ebike: Ebike): void {
    this.router.navigate(['/details', ebike.id]);
    // LEGACY: Old approach using string slug
    // const id = ebike.name.toLowerCase().replace(/\s+/g, '-');
    // this.router.navigate(['/details', id]);
  }

  addBike(): void {
    this.router.navigate(['/add-bike']);
  }
}
