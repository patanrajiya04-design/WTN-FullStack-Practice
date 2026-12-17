import { Component } from '@angular/core';
import { TemplateForm } from './template-form/template-form';
import { ReactiveRegistration } from './reactive-form/reactive-form';

@Component({
  selector: 'app-root',
  imports: [TemplateForm, ReactiveRegistration],
  templateUrl: './app.html',
})
export class App {}
