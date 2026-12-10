import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { BudgetService } from '../../core/budget';
import { CalendarEvents } from '../../core/calendar-events';
import { CatalogStore } from '../../core/catalog-store';
import { NewsBriefing } from '../../core/news-briefing';
import { Dashboard } from './dashboard';

describe('Dashboard', () => {
  beforeEach(async () => {
    vi.spyOn(Storage.prototype, 'getItem').mockReturnValue(null);
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => undefined);
    await TestBed.configureTestingModule({
      imports: [Dashboard],
      providers: [
        provideRouter([]),
        BudgetService,
        CatalogStore,
        NewsBriefing,
        CalendarEvents,
      ],
    }).compileComponents();
  });

  it('renders dashboard sections', () => {
    const fixture = TestBed.createComponent(Dashboard);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Dashboard');
    expect(fixture.nativeElement.textContent).toContain('Calendário');
    expect(fixture.nativeElement.textContent).toContain('Radar construção');
  });
});
