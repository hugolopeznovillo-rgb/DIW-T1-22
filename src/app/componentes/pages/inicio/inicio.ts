import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { catchError, map, of, startWith } from 'rxjs';
import { Vehiculo } from '../../../core/models/vehiculo';
import { VehiculosService } from '../../../core/services/vehiculos';
import { VehicleCard } from '../../shared/vehicle-card/vehicle-card';

interface EstadoDestacados {
  vehiculos: Vehiculo[];
  cargando: boolean;
  error: boolean;
}

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [RouterLink, AsyncPipe, VehicleCard],
  templateUrl: './inicio.html',
  styleUrl: './inicio.scss',
})
export class Inicio {
  protected readonly destacados$ = inject(VehiculosService).obtenerVehiculos().pipe(
    map((vehiculos): EstadoDestacados => ({
      vehiculos: vehiculos.filter((vehiculo) => vehiculo.destacado).slice(0, 3),
      cargando: false,
      error: false,
    })),
    startWith<EstadoDestacados>({ vehiculos: [], cargando: true, error: false }),
    catchError(() => of<EstadoDestacados>({ vehiculos: [], cargando: false, error: true })),
  );
}
