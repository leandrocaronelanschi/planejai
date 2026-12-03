import {
  CalendarClock,
  CreditCardIcon,
  Goal,
  Landmark,
  PiggyBank,
  Wallet,
} from 'lucide-react'
import { useParams } from 'react-router-dom'

import { AIInsightsCard } from '@/components/features/SimulationResults/AIInsightCardProps'
import { Card } from '@/components/features/SimulationResults/Card'
import { PageHero } from '@/components/shared/PageHero'
import { useSimulationStorage } from '@/hooks/useSimulationStorage'
import { parseCurrency } from '@/utils/currency'
import { calcMonthlySavings } from '@/utils/simulation'

const formatReais = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
})

export function SimulationResultsPage() {
  const { id } = useParams<{ id: string }>()
  const { getFormData } = useSimulationStorage()

  const data = id ? getFormData(id) : null

  if (!data) {
    return <p>Simulação não encontrada.</p>
  }

  const availableCents = Math.round(calcMonthlySavings(data) * 100)
  const goalCents = Math.round(parseCurrency(data.goalAmount) * 100)
  const months = Number(data.goalDeadline)
  const targetCents =
    Number.isInteger(months) && months > 0 && goalCents > 0
      ? Math.ceil(goalCents / months)
      : null
  const marginCents = targetCents === null ? null : availableCents - targetCents

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
      <PageHero
        title="Resultado da sua simulação"
        subtitle="Com base no seu perfil financeiro e objetivos."
      />
      <div className="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card
          icon={Goal}
          label="Custo da Meta"
          value={data.goalAmount}
          subtitle={data.goalName}
        />
        <Card
          icon={CalendarClock}
          label="Prazo"
          value={`${data.goalDeadline} meses`}
          subtitle={'Prazo para atingir a meta'}
        />
        <Card
          variant="primary"
          icon={PiggyBank}
          label="Saldo mensal estimado"
          value={formatReais.format(availableCents / 100)}
          subtitle="Renda menos custos fixos e parcelas"
        />
      </div>

      {targetCents !== null && marginCents !== null && (
        <section
          aria-labelledby="viabilidade-da-meta"
          className="bg-card text-foreground mb-6 rounded-2xl border border-border p-5 sm:p-6"
        >
          <h2 id="viabilidade-da-meta" className="mb-2 text-lg font-semibold">
            A meta cabe no seu orçamento?
          </h2>
          <p>
            Para atingir a meta no prazo, a simulação prevê guardar{' '}
            <strong>{formatReais.format(targetCents / 100)}</strong> por mês.
          </p>
          <p className="mt-2">
            {marginCents < 0 &&
              `Faltam ${formatReais.format(-marginCents / 100)} por mês no cenário informado.`}
            {marginCents === 0 && 'A meta usa todo o saldo mensal estimado.'}
            {marginCents > 0 &&
              `Sobram ${formatReais.format(marginCents / 100)} por mês após reservar o valor da meta.`}
          </p>
          <p className="text-muted-foreground mt-3 text-sm">
            Estimativa com os valores informados, sem considerar rendimentos ou
            despesas imprevistas.
          </p>
        </section>
      )}
      <div className="grid gap-6 lg:grid-cols-3">
        <AIInsightsCard simulationId={data.id} />
        <div className="order-1 flex flex-col gap-6 lg:order-2">
          <Card
            icon={Wallet}
            label="Renda mensal"
            value={data.income}
            subtitle={'Renda total bruta por mês'}
          />
          <Card
            icon={CreditCardIcon}
            label="Custos Fixos de Vida"
            value={data.expenses}
            subtitle={'Gastos essenciais por mês'}
          />
          <Card
            icon={Landmark}
            label="Dívidas / Parcelas"
            value={data.debts}
            subtitle={'Valor comprometido em parcelas/depósito'}
          />
        </div>
      </div>
    </main>
  )
}
