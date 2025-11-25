import { Component } from '@angular/core';
import { Student } from '../models/students';

@Component({
  selector: 'app-students-list',
  templateUrl: './students-list.component.html'
})
export class StudentsListComponent {
  students: Student[] = [
    new Student(1, 'משה', 'יעקובוביץ', '050-1234567', 'תל אביב', 90, true),
    new Student(2, 'תמר', 'כהן', '050-7654321', 'בני ברק', 85, true),
    new Student(3, 'יונתן', 'שפירא', '050-3333333', ' פתח תקווה', 70, false),
    new Student(4, 'יעל', 'חדד', '050-3333333', 'בת ים', 78, false),
  ];

  onStudentClick(student: Student) {
    alert(`בחרת את ${student.firstName} ${student.lastName}`);
  }
}
