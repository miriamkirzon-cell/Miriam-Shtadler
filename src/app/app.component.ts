import { Component } from '@angular/core';
import { StudentsListComponent } from './students_list/students-list.component';

@Component({
  selector: 'app-root',
  template: `
    <h2>{{ getGreeting() }}</h2>
    <h1>{{ title }}</h1>
    <app-students-list></app-students-list>
  `
})
export class AppComponent {
  title: string = 'קורס אנגולר בשיטה מיוחדת';

  getGreeting(): string {
    const hour = new Date().getHours();
    if (hour < 12) return 'בוקר אור';
    if (hour < 18) return 'צהריים נפלאים';
    return 'ערב נהדר';
  }
}
