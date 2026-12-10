import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { BudgetService } from '../../core/budget';
import { BudgetList } from './budget-list';

describe('BudgetList', () => {
  beforeEach(async () => {
    vi.spyOn(Storage.prototype, 'getItem').mockReturnValue(null);
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => undefined);
    await TestBed.configureTestingModule({
      imports: [BudgetList],
      providers: [provideRouter([]), BudgetService],
    }).compileComponents();
  });

  it('shows the empty state', () => {
    const fixture = TestBed.createComponent(BudgetList);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Nenhum orçamento ainda');
  });
});
