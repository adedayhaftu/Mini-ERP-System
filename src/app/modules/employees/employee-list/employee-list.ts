import { Component, OnInit, ChangeDetectorRef } from '@angular/core';  // ✅ Add ChangeDetectorRef
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-employee-list',
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css',
  standalone: true,
  imports: [CommonModule]
})
export class EmployeeList implements OnInit {
  
  employees: any[] = [];
  loading = true;
  private apiUrl = 'https://jsonplaceholder.typicode.com/users';

  // ✅ Inject ChangeDetectorRef
  constructor(
    private http: HttpClient,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    console.log('🎯 EmployeeList component initialized');
    
    this.http.get<any[]>(this.apiUrl).subscribe({
      next: (data: any[]) => {
        console.log('✅ Data received:', data);
        this.employees = data;
        this.loading = false;
        
        // ✅ Force Angular to update the UI
        this.cdr.detectChanges();
        
        console.log('✅ Loading set to false, employees count:', this.employees.length);
      },
      error: (err: any) => {
        console.error('❌ Error fetching employees:', err);
        this.loading = false;
        this.cdr.detectChanges();  // ✅ Also detect changes on error
      }
    });
  }
}