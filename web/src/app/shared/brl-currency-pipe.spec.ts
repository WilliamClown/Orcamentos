import { describe, expect, it } from 'vitest';
import { BrlCurrencyPipe } from './brl-currency-pipe';

describe('BrlCurrencyPipe', () => {
  const pipe = new BrlCurrencyPipe();

  it('formats BRL values', () => {
    expect(pipe.transform(1429)).toMatch(/R\$\s?1\.429,00/);
  });

  it('falls back to zero for invalid values', () => {
    expect(pipe.transform(null)).toMatch(/R\$\s?0,00/);
    expect(pipe.transform(Number.NaN)).toMatch(/R\$\s?0,00/);
  });
});
