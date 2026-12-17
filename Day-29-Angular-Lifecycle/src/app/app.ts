import { Component } from '@angular/core';
import { LifecycleDemo } from './lifecycle-demo/lifecycle-demo';
import { LogPanel } from './log-panel/log-panel';

@Component({
  selector: 'app-root',
  imports: [LifecycleDemo, LogPanel],
  templateUrl: './app.html',
})
export class App {}
