import { Component } from '@angular/core';
import { ParentComponent } from './parent/parent';

@Component({
  selector: 'app-root',
  imports: [ParentComponent],
  templateUrl: './app.html',
})
export class App {}
