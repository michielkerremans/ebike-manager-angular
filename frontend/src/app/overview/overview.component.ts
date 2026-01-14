import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Ebike } from '../models/ebike.model';
import { MOCK_EBIKES } from '../mock-ebikes';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-overview',
  templateUrl: './overview.component.html',
  styleUrls: ['./overview.component.css'],
  standalone: true,
  imports: [CommonModule, MatCardModule]
})
export class OverviewComponent implements OnInit {
  ebikes: Ebike[] = [];

  ngOnInit(): void {
    this.ebikes = MOCK_EBIKES;
    console.log('Ebike array:', this.ebikes);
  }
}
