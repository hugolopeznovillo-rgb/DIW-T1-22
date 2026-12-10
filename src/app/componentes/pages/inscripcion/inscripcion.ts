import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-inscripcion',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './inscripcion.html',
  styleUrl: './inscripcion.scss',
})
export class Inscripcion {
  private readonly formBuilder = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  protected readonly enviado = signal(false);

  protected readonly formulario = this.formBuilder.nonNullable.group({
    nombre: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    telefono: ['', [Validators.required, Validators.pattern(/^[0-9 +()-]{9,20}$/)]],
    tipoParticipante: ['Piloto', Validators.required],
    marca: ['', [Validators.required, Validators.minLength(2)]],
    modelo: ['', [Validators.required, Validators.minLength(2)]],
    anio: ['', [Validators.required, Validators.min(1900), Validators.max(2026)]],
    matricula: ['', [Validators.required, Validators.minLength(4)]],
    categoria: ['Clásico europeo', Validators.required],
    notas: [''],
    privacidad: [false, Validators.requiredTrue],
  });

  constructor() {
    const vehiculo = this.route.snapshot.queryParamMap.get('vehiculo');
    if (vehiculo) {
      this.formulario.patchValue({ modelo: vehiculo.replaceAll('-', ' '), notas: 'Consulta iniciada desde la ficha del catálogo.' });
    }
  }

  protected enviar(): void {
    this.formulario.markAllAsTouched();
    if (this.formulario.invalid) return;

    this.enviado.set(true);
  }

  protected nuevaInscripcion(): void {
    this.enviado.set(false);
    this.formulario.reset({
      tipoParticipante: 'Piloto',
      categoria: 'Clásico europeo',
      privacidad: false,
    });
  }
}
