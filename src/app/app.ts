import { Component, signal } from '@angular/core';
import {Alumno} from './alumno.model';
import {Servicio} from './servicio';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('untitled1');

  textoRandom="";

  constructor(private servicio: Servicio) {

  }


  alumnoMes="Nadie";

  alumnos=[
    {
      nombre:"Izan",
      nivelTocarHuevos:"Medio"
    },
    {
      nombre:"Fran",
      nivelTocarHuevos:"Bajo"
    },
    {
      nombre:"Jordi",
      nivelTocarHuevos:"Alto"
    },
    {
      nombre:"Angel M",
      nivelTocarHuevos:"Nulo"
    },
  ];

  obtenerAlumnoVotado(alumno:Alumno){
    this.alumnoMes=alumno.nombre;
    this.servicio.generarAlerta();
  }

}
