import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PeriodicTableComponent } from "./components/periodictable/periodictable";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, PeriodicTableComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
}
