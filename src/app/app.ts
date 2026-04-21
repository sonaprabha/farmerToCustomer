import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './shared/header/header';
import { Footer } from './shared/footer/footer';
import { Home } from './pages/home/home';
import { Dashbord } from './pages/dashbord/dashbord';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header,Footer,Home, Dashbord],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('farmerToCustomer');
}
