import { describe, expect, it } from 'vitest';
import { CalendarEvents } from './calendar-events';
import { Budget } from './models';

describe('CalendarEvents', () => {
  const service = new CalendarEvents();

  it('places sent and validity events in the month grid', () => {
    const budgets = [
      {
        id: 'orc_1',
        title: 'Muro',
        status: 'sent',
        clientName: '',
        clientPhone: '',
        clientAddress: '',
        notes: '',
        createdAt: '2026-12-01T12:00:00.000Z',
        updatedAt: '2026-12-01T12:00:00.000Z',
        sentAt: '2026-12-09T12:00:00.000Z',
        lines: [],
      },
    ] as Budget[];

    const days = service.buildMonth(2026, 11, budgets);
    expect(days.length % 7).toBe(0);
    const sentDay = days.find((day) => day.date === '2026-12-09');
    expect(sentDay?.events.some((event) => event.kind === 'sent')).toBe(true);
  });
});
