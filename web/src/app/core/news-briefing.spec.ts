import { describe, expect, it } from 'vitest';
import { NewsBriefing } from './news-briefing';
import { Budget } from './models';

describe('NewsBriefing', () => {
  const service = new NewsBriefing();

  it('returns sample construction and innovation news', () => {
    const news = service.listNews();
    expect(news.some((item) => item.category === 'construcao')).toBe(true);
    expect(news.some((item) => item.category === 'inovacao')).toBe(true);
    expect(news.every((item) => item.sample)).toBe(true);
  });

  it('builds local insights from budgets', () => {
    const budgets = [
      {
        id: '1',
        title: 'A',
        status: 'sent',
        clientName: '',
        clientPhone: '',
        clientAddress: '',
        notes: '',
        createdAt: '',
        updatedAt: '',
        lines: [],
      },
      {
        id: '2',
        title: 'B',
        status: 'accepted',
        clientName: '',
        clientPhone: '',
        clientAddress: '',
        notes: '',
        createdAt: '',
        updatedAt: '',
        lines: [],
      },
    ] as Budget[];

    const insights = service.localInsights(budgets);
    expect(insights.some((item) => item.id === 'i-open')).toBe(true);
    expect(insights.some((item) => item.id === 'i-accept')).toBe(true);
  });
});
