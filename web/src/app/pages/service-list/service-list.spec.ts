import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { CatalogStore } from '../../core/catalog-store';
import { ServiceList } from './service-list';

describe('ServiceList', () => {
  beforeEach(async () => {
    vi.spyOn(Storage.prototype, 'getItem').mockReturnValue(null);
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => undefined);
    await TestBed.configureTestingModule({
      imports: [ServiceList],
      providers: [CatalogStore],
    }).compileComponents();
  });

  it('renders the services registration page', () => {
    const fixture = TestBed.createComponent(ServiceList);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Serviços');
    expect(fixture.nativeElement.textContent).toContain('Salvar serviço');
  });
});
