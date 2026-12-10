import { Component, input } from '@angular/core';
import { Vehiculo } from '../../../core/models/vehiculo';

@Component({
  selector: 'app-vehicle-card',
  standalone: true,
  templateUrl: './vehicle-card.html',
  styleUrl: './vehicle-card.scss',
})
export class VehicleCard {
  readonly vehiculo = input.required<Vehiculo>();
}
