import { Component } from '@angular/core';
import { NgClass, NgStyle } from '@angular/common';
import { STUDENTS } from '../student-data';

// Exercise 3: attribute directives change how an existing element LOOKS or BEHAVES
@Component({
  selector: 'app-attribute-directives',
  imports: [NgClass, NgStyle],
  templateUrl: './attribute-directives.html',
})
export class AttributeDirectives {
  students = STUDENTS;
  highlight = true;
  fontSize = 16;
}
