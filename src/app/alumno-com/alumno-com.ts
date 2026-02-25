import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {Alumno} from '../alumno.model';

@Component({
  selector: 'app-alumno-com',
  standalone: false,
  templateUrl: './alumno-com.html',
  styleUrl: './alumno-com.css',
})
export class AlumnoCom implements OnInit {
  @Input() alumno: Alumno;
  @Output() evento=new EventEmitter<Alumno>()

  constructor() {
  }
  ngOnInit() {

  }

  votarAlumno(){
    this.evento.emit(this.alumno);
  }
}
