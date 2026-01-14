import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { Ebike } from '../models/ebike.model';
import { EbikeService } from '../services/ebike.service';
// import { MOCK_EBIKES } from '../mock-ebikes';

@Component({
  selector: 'app-details',
  templateUrl: './details.component.html',
  styleUrls: ['./details.component.css'],
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule]
})
export class DetailsComponent implements OnInit {
  ebike?: Ebike;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private ebikeService: EbikeService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.ebikeService.getById(Number(id)).subscribe({
        next: (data) => {
          this.ebike = data;
        },
        error: (error) => {
          console.error('Error loading ebike:', error);
          this.router.navigate(['/']);
        }
      });
    }
    // LEGACY FALLBACK: Old approach using name slug
    // if (id) {
    //   this.ebike = MOCK_EBIKES.find(bike => bike.name.toLowerCase().replace(/\s+/g, '-') === id);
    // }
  }

  goBack(): void {
    this.router.navigate(['/']);
  }

  removeBike(): void {
    if (!this.ebike) return;

    if (confirm(`Are you sure you want to delete ${this.ebike.name}?`)) {
      this.ebikeService.delete(this.ebike.id).subscribe({
        next: () => {
          console.log('Bike removed:', this.ebike?.name);
          this.router.navigate(['/']);
        },
        error: (error) => {
          console.error('Error deleting ebike:', error);
        }
      });
    }
    // LEGACY: Old approach directly modifying array
    // if (!this.ebike) return;
    // if (confirm(`Are you sure you want to delete ${this.ebike.name}?`)) {
    //   const index = MOCK_EBIKES.findIndex(bike => bike.name === this.ebike?.name);
    //   if (index > -1) {
    //     MOCK_EBIKES.splice(index, 1);
    //     console.log('Bike removed:', this.ebike.name);
    //     this.router.navigate(['/']);
    //   }
    // }
  }
}
