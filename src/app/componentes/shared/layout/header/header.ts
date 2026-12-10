import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  protected menuAbierto = false;

  protected alternarMenu(): void {
    this.menuAbierto = !this.menuAbierto;
  }

  protected cerrarMenu(toggle?: HTMLButtonElement): void {
    this.menuAbierto = false;
    toggle?.focus();
  }
}
