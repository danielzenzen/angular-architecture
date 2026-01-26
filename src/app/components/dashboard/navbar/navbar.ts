import { Component, computed, inject, signal } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { RouterModule } from '@angular/router';
import { UiSettingsStore } from '../../../core/uiSettings/ui-settings.store';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatSelectModule,
    RouterModule,
  ],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.scss'],
})
export class Navbar {
  uiSettings = inject(UiSettingsStore);

  languages = this.uiSettings.supportedLanguages().map((code) => {
    switch (code) {
      case 'en':
        return { code, label: 'English' };
      case 'de':
        return { code, label: 'Deutsch' };
      case 'fr':
        return { code, label: 'Français' };
      default:
        return { code, label: code };
    }
  });

  toggleDarkMode() {
    this.uiSettings.setTheme(this.uiSettings.isDark() ? 'light' : 'dark');
  }

  changeLanguage(lang: string) {
    this.uiSettings.setLanguage(lang as any);
  }
}
