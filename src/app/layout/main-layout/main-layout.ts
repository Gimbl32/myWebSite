import { Component } from '@angular/core';
import { Footer } from '../../shared/components/footer/footer';
import { Header } from '../../shared/components/header/header';
import { RouterOutlet } from '@angular/router';



@Component({
  selector: 'app-main-layout',
  imports: [Header, Footer , RouterOutlet],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.css',
})
export class MainLayout {}
