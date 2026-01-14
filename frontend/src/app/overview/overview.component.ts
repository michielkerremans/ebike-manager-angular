import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Ebike } from '../models/ebike.model';
import { MOCK_EBIKES } from '../mock-ebikes';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-overview',
  templateUrl: './overview.component.html',
  styleUrls: ['./overview.component.css'],
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule]
})
export class OverviewComponent implements OnInit {
  ebikes: Ebike[] = [];

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.ebikes = MOCK_EBIKES;
    console.log('Ebike array:', this.ebikes);
  }

  viewDetails(ebike: Ebike): void {
    const id = ebike.name.toLowerCase().replace(/\s+/g, '-');
    this.router.navigate(['/details', id]);
  }

  addBike(): void {
    this.router.navigate(['/add-bike']);
  }
}
