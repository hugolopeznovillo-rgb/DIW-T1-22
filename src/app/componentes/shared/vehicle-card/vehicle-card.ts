import { Component, input } from '@angular/core';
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
}
