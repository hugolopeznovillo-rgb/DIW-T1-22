import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Vehiculo } from '../../../core/models/vehiculo';

@Component({
  selector: 'app-vehicle-card',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './vehicle-card.html',
  styleUrl: './vehicle-card.scss',
})
export class VehicleCard {
  readonly vehiculo = input.required<Vehiculo>();
  readonly detalle = input(false);
  readonly seleccionar = output<Vehiculo>();

  protected abrirDetalle(): void {
    this.seleccionar.emit(this.vehiculo());
  }
}
