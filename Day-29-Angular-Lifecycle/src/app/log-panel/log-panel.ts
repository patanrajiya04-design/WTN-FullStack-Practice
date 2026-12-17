import { Component } from '@angular/core';
import { LogService } from '../log.service';

@Component({
  selector: 'app-log-panel',
  templateUrl: './log-panel.html',
})
export class LogPanel {
  constructor(public log: LogService) {}
}
