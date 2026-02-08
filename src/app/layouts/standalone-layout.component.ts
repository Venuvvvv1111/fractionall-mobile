import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router'; // ✅ Import RouterModule

@Component({
  selector: 'app-standalone-layout',
  standalone: true,
  imports: [CommonModule, RouterModule], // ✅ Add RouterModule here
  template: `<router-outlet></router-outlet>`,
})
export class StandaloneLayoutComponent {}
