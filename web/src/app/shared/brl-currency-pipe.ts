import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'brlCurrency',
})
export class BrlCurrencyPipe implements PipeTransform {
  private readonly formatter = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });

  transform(value: number | null | undefined): string {
    if (value == null || !Number.isFinite(value)) {
      return this.formatter.format(0);
    }
    return this.formatter.format(value);
  }
}
