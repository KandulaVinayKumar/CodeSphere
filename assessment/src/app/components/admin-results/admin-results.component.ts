

import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import * as XLSX from 'xlsx';
import * as FileSaver from 'file-saver';

@Component({
  selector: 'app-admin-results',
  templateUrl: './admin-results.component.html',
  styleUrls: ['./admin-results.component.css']
})
export class AdminResultsComponent implements OnInit {
  results: any[] = [];
  filteredResults: any[] = [];
  sortBy: string = 'score';
  fromDate: string = '';
  toDate: string = '';
  searchTerm: string = '';
  selectedSkill: string = '';
  scoreRange: string = '';
  selectedComplexity: string = '';

  constructor(private http: HttpClient, private router: Router) {}

  ngOnInit(): void {
    this.fetchResults();
  };

  goToAdminHome() {
    this.router.navigate(['/admin/admin-home']);
  }

  logout() {
    localStorage.removeItem('user');
    this.router.navigate(['/']);
  }


  fetchResults() {
    let url = `http://localhost:5004/api/admin/results?sortBy=${this.sortBy}`;
    if (this.fromDate) url += `&from=${this.fromDate}`;
    if (this.toDate) url += `&to=${this.toDate}`;

    this.http.get<any[]>(url).subscribe({
      next: (data) => {
        this.results = data;
        this.filteredResults = data;
      },
      error: (err) => console.error('Failed to load results', err)
    });
  }

  applyFilters(): void {
    const term = this.searchTerm.trim().toLowerCase();

    this.filteredResults = this.results.filter(result => {
      const matchSearch = result.username.toLowerCase().includes(term);
      const matchSkill = this.selectedSkill === '' || result.skillName === this.selectedSkill;
      const matchScore = this.scoreRange === '' || (
        (this.scoreRange === '0-50' && result.percentage >= 0 && result.percentage <= 50) ||
        (this.scoreRange === '51-75' && result.percentage > 50 && result.percentage <= 75) ||
        (this.scoreRange === '76-100' && result.percentage > 75 && result.percentage <= 100)
      );
      const matchComplexity = this.selectedComplexity === '' || result.complexity === this.selectedComplexity;
      return matchSearch && matchSkill && matchScore && matchComplexity;
    });
  }

  onSearchChange(): void {
    this.applyFilters();
  }

  onSkillChange(): void {
    this.applyFilters();
  }

  onScoreRangeChange(): void {
    this.applyFilters();
  }

  onComplexityChange(): void {
    this.applyFilters();
  }

  getUniqueSkills(): string[] {
    const skillSet = new Set(this.results.map(r => r.skillName));
    return Array.from(skillSet);
  }

  getUniqueComplexities(): string[] {
    const set = new Set(this.results.map(r => r.complexity));
    return Array.from(set);
  }

  downloadExcel(): void {
    const exportData = this.filteredResults.map(result => ({
      Username: result.username,
      Skill: result.skillName,
      Score: result.score,
      Percentage: result.percentage + '%',
      Complexity: result.complexity,
      SubmittedAt: new Date(result.submittedAt).toLocaleString()
    }));

    const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(exportData);
    const workbook: XLSX.WorkBook = { Sheets: { 'Results': worksheet }, SheetNames: ['Results'] };
    const excelBuffer: any = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });

    const blob: Blob = new Blob([excelBuffer], { type: 'application/octet-stream' });
    FileSaver.saveAs(blob, 'AdminResults.xlsx');
  }
}