import { DecimalPipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { catchError, map, of } from 'rxjs';
import { VehiculosService } from '../../../core/services/vehiculos';

@Component({
  selector: 'app-vehiculo-detalle',
  standalone: true,
  imports: [DecimalPipe, RouterLink],
  templateUrl: './vehiculo-detalle.html',
  styleUrl: './vehiculo-detalle.scss',
})
export class VehiculoDetalle {
  private readonly route = inject(ActivatedRoute);
  private readonly vehiculos = toSignal(
    inject(VehiculosService).obtenerVehiculos().pipe(catchError(() => of([]))),
    { initialValue: [] },
  );

  protected readonly vehiculo = computed(() => {
    const id = this.route.snapshot.paramMap.get('id');
    return this.vehiculos().find((item) => item.id === id) ?? null;
  });
}
