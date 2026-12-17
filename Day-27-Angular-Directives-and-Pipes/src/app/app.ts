import { Component } from '@angular/core';
import { ControlFlow } from './control-flow/control-flow';
import { TraditionalDirectives } from './traditional-directives/traditional-directives';
import { AttributeDirectives } from './attribute-directives/attribute-directives';
import { PipesDemo } from './pipes-demo/pipes-demo';
import { StudentList } from './student-list/student-list';

@Component({
  selector: 'app-root',
  imports: [ControlFlow, TraditionalDirectives, AttributeDirectives, PipesDemo, StudentList],
  templateUrl: './app.html',
})
export class App {}
