import { DecimalPipe } from '@angular/common';
import { Component, computed, effect, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { catchError, of } from 'rxjs';
import { Vehiculo } from '../../../core/models/vehiculo';
import { VehiculosService } from '../../../core/services/vehiculos';
import { VehicleCard } from '../../shared/vehicle-card/vehicle-card';

@Component({
  selector: 'app-catalogo',
  standalone: true,
  imports: [DecimalPipe, RouterLink, VehicleCard],
  templateUrl: './catalogo.html',
  styleUrl: './catalogo.scss',
})
export class Catalogo {
  private readonly route = inject(ActivatedRoute);
  private readonly vehiculosResult = toSignal(
    inject(VehiculosService).obtenerVehiculos().pipe(catchError(() => of([]))),
    { initialValue: [] },
  );

  protected readonly busqueda = signal('');
  protected readonly categoria = signal('Todas');
  protected readonly anio = signal('Todos');
  protected readonly orden = signal('nombre');
  protected readonly seleccionado = signal<Vehiculo | null>(null);

  constructor() {
    effect(() => {
      const vehiculoId = this.route.snapshot.queryParamMap.get('vehiculo');
      const vehiculos = this.vehiculos();
      if (vehiculoId) {
        this.seleccionado.set(vehiculos.find((item) => item.id === vehiculoId) ?? null);
      }
    });

    this.route.queryParamMap.subscribe((parametros) => {
      this.busqueda.set(parametros.get('buscar') ?? '');
      const vehiculoId = parametros.get('vehiculo');
      if (vehiculoId) {
        const vehiculo = this.vehiculos().find((item) => item.id === vehiculoId);
        this.seleccionado.set(vehiculo ?? null);
      }
    });
  }

  protected readonly vehiculos = computed(() => this.vehiculosResult());
  protected readonly categorias = computed(() =>
    ['Todas', ...new Set(this.vehiculos().map((vehiculo) => vehiculo.categoria))],
  );
  protected readonly anios = computed(() =>
    ['Todos', ...new Set(this.vehiculos().map((vehiculo) => String(vehiculo.anio)).sort())],
  );

  protected readonly filtrados = computed(() => {
    const texto = this.busqueda().trim().toLowerCase();

    const coincidencias = this.vehiculos().filter((vehiculo) => {
      const coincideTexto = !texto ||
        vehiculo.nombre.toLowerCase().includes(texto) ||
        vehiculo.categoria.toLowerCase().includes(texto);
      const coincideCategoria = this.categoria() === 'Todas' || vehiculo.categoria === this.categoria();
      const coincideAnio = this.anio() === 'Todos' || String(vehiculo.anio) === this.anio();

      return coincideTexto && coincideCategoria && coincideAnio;
    });

    return [...coincidencias].sort((a, b) => {
      if (this.orden() === 'anio') return b.anio - a.anio || a.nombre.localeCompare(b.nombre);
      if (this.orden() === 'potencia') return b.potencia - a.potencia || a.nombre.localeCompare(b.nombre);
      return a.nombre.localeCompare(b.nombre);
    });
  });

  protected actualizarBusqueda(evento: Event): void {
    this.busqueda.set((evento.target as HTMLInputElement).value);
  }

  protected actualizarCategoria(evento: Event): void {
    this.categoria.set((evento.target as HTMLSelectElement).value);
  }

  protected actualizarAnio(evento: Event): void {
    this.anio.set((evento.target as HTMLSelectElement).value);
  }

  protected actualizarOrden(evento: Event): void {
    this.orden.set((evento.target as HTMLSelectElement).value);
  }

  protected seleccionarVehiculo(vehiculo: Vehiculo): void {
    this.seleccionado.set(vehiculo);
  }

  protected cerrarDetalle(): void {
    this.seleccionado.set(null);
  }

  protected limpiarFiltros(): void {
    this.busqueda.set('');
    this.categoria.set('Todas');
    this.anio.set('Todos');
    this.orden.set('nombre');
  }
}
