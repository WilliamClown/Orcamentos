import { DatePipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BudgetService } from '../../core/budget';
import { CalendarEvents } from '../../core/calendar-events';
import { CatalogStore } from '../../core/catalog-store';
import { NewsBriefing } from '../../core/news-briefing';
import { BrlCurrencyPipe } from '../../shared/brl-currency-pipe';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink, DatePipe, BrlCurrencyPipe],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  private readonly budgetsApi = inject(BudgetService);
  private readonly catalog = inject(CatalogStore);
  private readonly newsApi = inject(NewsBriefing);
  private readonly calendarApi = inject(CalendarEvents);

  private readonly cursor = signal(new Date());

  protected readonly weekdays = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];

  protected readonly summary = computed(() =>
    this.budgetsApi.reportSummary(
      this.catalog.list('product').length,
      this.catalog.list('labor').length,
    ),
  );

  protected readonly news = computed(() => this.newsApi.listNews().slice(0, 5));
  protected readonly insights = computed(() =>
    this.newsApi.localInsights(this.budgetsApi.budgets()),
  );

  protected readonly monthLabel = computed(() => {
    const date = this.cursor();
    return date.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });
  });

  protected readonly days = computed(() => {
    const date = this.cursor();
    return this.calendarApi.buildMonth(
      date.getFullYear(),
      date.getMonth(),
      this.budgetsApi.budgets(),
    );
  });

  protected readonly selectedDate = signal(this.calendarApi.toDateKey(new Date()));

  protected readonly selectedEvents = computed(() => {
    const key = this.selectedDate();
    return this.days().find((day) => day.date === key)?.events ?? [];
  });

  protected previousMonth(): void {
    const date = new Date(this.cursor());
    date.setMonth(date.getMonth() - 1);
    this.cursor.set(date);
  }

  protected nextMonth(): void {
    const date = new Date(this.cursor());
    date.setMonth(date.getMonth() + 1);
    this.cursor.set(date);
  }

  protected selectDay(date: string): void {
    this.selectedDate.set(date);
  }

  protected dayNumber(date: string): string {
    return date.slice(-2);
  }
}
