import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';

interface WeatherForecast {
  date: string;
  temperatureC: number;
  temperatureF: number;
  summary: string;
}

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'https://localhost:7125/WeatherForecast';

  protected readonly title = signal('TesteAngular3');
  protected readonly forecasts = signal<WeatherForecast[]>([]);
  protected readonly isLoading = signal(true);
  protected readonly errorMessage = signal('');

  ngOnInit(): void {
    this.loadForecasts();
  }

  protected loadForecasts(): void {
    this.isLoading.set(true);
    this.errorMessage.set('');

    this.http.get<WeatherForecast[]>(this.apiUrl).subscribe({
      next: (data) => {
        this.forecasts.set(data);
        this.isLoading.set(false);
      },
      error: () => {
        this.errorMessage.set(
          'Nao foi possivel carregar as previsoes. Verifique se a API esta rodando em https://localhost:7125.',
        );
        this.forecasts.set([]);
        this.isLoading.set(false);
      },
    });
  }
}
