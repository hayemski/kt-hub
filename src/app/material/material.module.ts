import { NgModule } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule, MatIconRegistry } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { APP_ICONS, iconSvg } from './icons';

/**
 * Only the Material components the app uses: each module added here grows the main bundle.
 * Their themes are included in src/styles/_theme.scss; add both when using a new component.
 */
const MODULES = [
  MatExpansionModule,
  MatFormFieldModule,
  MatIconModule,
  MatInputModule,
  MatSelectModule,
];

@NgModule({
  imports: MODULES,
  exports: MODULES,
})
export class MaterialModule {
  constructor(registry: MatIconRegistry, sanitizer: DomSanitizer) {
    for (const [name, path] of Object.entries(APP_ICONS)) {
      // Constant markup from icons.ts, so it is safe to trust.
      registry.addSvgIconLiteral(name, sanitizer.bypassSecurityTrustHtml(iconSvg(path)));
    }
  }
}
