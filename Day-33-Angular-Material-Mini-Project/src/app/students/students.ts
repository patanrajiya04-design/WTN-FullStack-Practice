import { AfterViewInit, Component, ViewChild, effect, inject } from '@angular/core';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { StudentsStore } from '../students-store';
import { Student } from '../student.model';
import { StudentDialog } from '../student-dialog/student-dialog';

@Component({
  selector: 'app-students',
  imports: [MatTableModule, MatPaginatorModule, MatSortModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatDialogModule, MatProgressBarModule],
  templateUrl: './students.html',
  styleUrl: './students.css',
})
export class StudentsPage implements AfterViewInit {
  store = inject(StudentsStore);
  private dialog = inject(MatDialog);

  columns = ['studentId', 'studentName', 'department', 'email', 'actions'];
  dataSource = new MatTableDataSource<Student>([]);
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor() {
    // whenever the store's list changes, give the new list to the table
    effect(() => { this.dataSource.data = this.store.students(); });
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;          // MatPaginator: pages
    this.dataSource.sort = this.sort;                    // MatSort: click a header to sort
  }

  applyFilter(event: Event): void {                      // MatFormField + MatInput: the search box
    this.dataSource.filter = (event.target as HTMLInputElement).value.trim().toLowerCase();
    this.dataSource.paginator?.firstPage();
  }

  // MatDialog: a pop-up form. Create and Update use the same dialog.
  openDialog(student?: Student): void {
    this.dialog.open(StudentDialog, { width: '420px', data: student ?? null }).afterClosed().subscribe((result) => {
      if (!result) return;
      if (student) this.store.update(student.studentId, result);
      else this.store.add(result);
    });
  }
}
