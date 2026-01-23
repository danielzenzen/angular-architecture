import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import type { Observable } from 'rxjs';
import type { AppSettings } from './appSettings.interface';

@Injectable({
  providedIn: 'root',
})
export class AppSettingsService {
  private http = inject(HttpClient);

  getAppSettings(): Observable<AppSettings> {
    return this.http.get<AppSettings>(`./public/app.settings.json`);
  }
}
