import { Injectable } from '@angular/core';
import { Budget } from './models';

export interface NewsItem {
  id: string;
  category: 'construcao' | 'inovacao';
  title: string;
  summary: string;
  source: string;
  publishedAt: string;
  sample: boolean;
}

export interface LocalInsight {
  id: string;
  title: string;
  detail: string;
}

/** Briefing editorial + insights locais (sem enviar dados a terceiros). */
@Injectable({ providedIn: 'root' })
export class NewsBriefing {
  private readonly feed: NewsItem[] = [
    {
      id: 'n1',
      category: 'construcao',
      title: 'Cimento e agregados: atenção ao lead time regional',
      summary:
        'Distribuidores reportam variação de prazo em areia e brita. Orçamentos com validade curta reduzem risco de reajuste.',
      source: 'Radar Orçamento · amostra',
      publishedAt: '2026-12-08',
      sample: true,
    },
    {
      id: 'n2',
      category: 'inovacao',
      title: 'Orçamentação assistida por dados vira padrão em obras leves',
      summary:
        'Equipes estão separando catálogo de serviços e produtos do documento comercial — o mesmo modelo deste app.',
      source: 'Radar Orçamento · amostra',
      publishedAt: '2026-12-07',
      sample: true,
    },
    {
      id: 'n3',
      category: 'construcao',
      title: 'Mão de obra especializada segue pressionando diárias',
      summary:
        'Pedreiro e acabamento sobem em capitais; vale destacar diária e m² no orçamento para o cliente comparar.',
      source: 'Radar Orçamento · amostra',
      publishedAt: '2026-12-05',
      sample: true,
    },
    {
      id: 'n4',
      category: 'inovacao',
      title: 'Do orçamento aceito ao pedido: o gargalo é o handoff',
      summary:
        'Converter proposta em pedido ou ordem de compra assim que o cliente aceita evita retrabalho e perda de margem.',
      source: 'Radar Orçamento · amostra',
      publishedAt: '2026-12-03',
      sample: true,
    },
    {
      id: 'n5',
      category: 'inovacao',
      title: 'Materiais de baixo carbono entram em especificações',
      summary:
        'Clientes começam a pedir alternativas em argamassa e tinta; cadastre variantes no catálogo de produtos.',
      source: 'Radar Orçamento · amostra',
      publishedAt: '2026-12-01',
      sample: true,
    },
  ];

  listNews(): NewsItem[] {
    return [...this.feed].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  }

  /** “IA” local: recomendações a partir dos próprios orçamentos — sem API externa. */
  localInsights(budgets: readonly Budget[]): LocalInsight[] {
    const insights: LocalInsight[] = [];
    const open = budgets.filter(
      (b) => b.status === 'draft' || b.status === 'saved' || b.status === 'sent',
    );
    const accepted = budgets.filter((b) => b.status === 'accepted');
    const converted = budgets.filter(
      (b) => b.status === 'order' || b.status === 'purchase_order',
    );

    if (open.length > 0) {
      insights.push({
        id: 'i-open',
        title: `${open.length} orçamento(s) em aberto`,
        detail:
          'Priorize envio e follow-up. Propostas paradas perdem validade com reajuste de material.',
      });
    }

    if (accepted.length > 0) {
      insights.push({
        id: 'i-accept',
        title: `${accepted.length} aceito(s) sem conversão`,
        detail:
          'Próximo passo: virar pedido ou ordem de compra para travar escopo e preços.',
      });
    }

    if (converted.length > 0) {
      insights.push({
        id: 'i-conv',
        title: `${converted.length} já viraram pedido/OC`,
        detail: 'Bom sinal de pipeline. Use o relatório para ver o valor convertido.',
      });
    }

    if (insights.length === 0) {
      insights.push({
        id: 'i-empty',
        title: 'Comece pelo cadastro e pelo primeiro orçamento',
        detail:
          'Cadastre serviços e produtos, monte uma proposta e acompanhe o calendário de envios.',
      });
    }

    return insights;
  }
}
