import { Injectable } from '@angular/core';
import { Budget } from './models';

export interface CalendarDay {
  date: string;
  inCurrentMonth: boolean;
  isToday: boolean;
  events: CalendarEvent[];
}

export interface CalendarEvent {
  id: string;
  budgetId: string;
  title: string;
  kind: 'created' | 'sent' | 'accepted' | 'converted' | 'validity';
}

@Injectable({ providedIn: 'root' })
export class CalendarEvents {
  buildMonth(year: number, monthIndex: number, budgets: readonly Budget[]): CalendarDay[] {
    const first = new Date(year, monthIndex, 1);
    const startPad = (first.getDay() + 6) % 7; // Monday-first
    const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
    const today = this.toDateKey(new Date());
    const eventMap = this.collectEvents(budgets);

    const cells: CalendarDay[] = [];
    for (let i = 0; i < startPad; i += 1) {
      const date = new Date(year, monthIndex, -startPad + i + 1);
      const key = this.toDateKey(date);
      cells.push({
        date: key,
        inCurrentMonth: false,
        isToday: key === today,
        events: eventMap.get(key) ?? [],
      });
    }

    for (let day = 1; day <= daysInMonth; day += 1) {
      const date = new Date(year, monthIndex, day);
      const key = this.toDateKey(date);
      cells.push({
        date: key,
        inCurrentMonth: true,
        isToday: key === today,
        events: eventMap.get(key) ?? [],
      });
    }

    while (cells.length % 7 !== 0) {
      const last = new Date(cells[cells.length - 1].date + 'T12:00:00');
      last.setDate(last.getDate() + 1);
      const key = this.toDateKey(last);
      cells.push({
        date: key,
        inCurrentMonth: false,
        isToday: key === today,
        events: eventMap.get(key) ?? [],
      });
    }

    return cells;
  }

  private collectEvents(budgets: readonly Budget[]): Map<string, CalendarEvent[]> {
    const map = new Map<string, CalendarEvent[]>();

    for (const budget of budgets) {
      this.push(map, budget.createdAt, {
        id: `${budget.id}-created`,
        budgetId: budget.id,
        title: `Criado: ${budget.title}`,
        kind: 'created',
      });
      if (budget.sentAt) {
        this.push(map, budget.sentAt, {
          id: `${budget.id}-sent`,
          budgetId: budget.id,
          title: `Enviado: ${budget.title}`,
          kind: 'sent',
        });
        const validity = new Date(budget.sentAt);
        validity.setDate(validity.getDate() + 15);
        this.push(map, validity.toISOString(), {
          id: `${budget.id}-validity`,
          budgetId: budget.id,
          title: `Validade sugerida: ${budget.title}`,
          kind: 'validity',
        });
      }
      if (budget.acceptedAt) {
        this.push(map, budget.acceptedAt, {
          id: `${budget.id}-accepted`,
          budgetId: budget.id,
          title: `Aceito: ${budget.title}`,
          kind: 'accepted',
        });
      }
      if (budget.convertedAt) {
        this.push(map, budget.convertedAt, {
          id: `${budget.id}-converted`,
          budgetId: budget.id,
          title: `Convertido: ${budget.title}`,
          kind: 'converted',
        });
      }
    }

    return map;
  }

  private push(
    map: Map<string, CalendarEvent[]>,
    iso: string,
    event: CalendarEvent,
  ): void {
    const key = this.toDateKey(new Date(iso));
    const list = map.get(key) ?? [];
    list.push(event);
    map.set(key, list);
  }

  toDateKey(date: Date): string {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }
}
