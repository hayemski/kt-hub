import { Pipe, PipeTransform } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

const symbol = (file: string, label: string) =>
  `<img class="kt-sym" alt="${label}" src="/assets/pics/${file}"/>`;

@Pipe({
  name: 'symReplace',
})
export class SymbolReplace implements PipeTransform {
  constructor(private sanitizer: DomSanitizer) {}

  transform(value: string | undefined): SafeHtml {
    if (!value) {
      return '';
    }

    value = value
      .replace(/\[PENT\]/g, symbol('f6.webp', 'pentagon'))
      .replace(/\[CIRCLE\]/g, symbol('f2.webp', 'circle'))
      .replace(/\[TRI\]/g, symbol('f1.webp', 'triangle'))
      .replace(/\[SQUARE\]/g, symbol('f3.webp', 'square'));

    return this.sanitizer.bypassSecurityTrustHtml(value);
  }
}
