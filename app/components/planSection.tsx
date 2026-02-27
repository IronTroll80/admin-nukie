
'use client'

import styles from './settings.module.css'
import { useState } from 'react'

type Plan = {
  id: string
  name: string
  price: number
  decimal: string
  perks: string[]
}

const plans: Plan[] = [
  {
    id: 'basic',
    name: 'Basic Plan',
    price: 99,
    decimal: '99',
    perks: [
      'Digital records, always accessible',
      'Visitor management',
      'Household tracking',
      'Email notifications'
    ]
  },
  {
    id: 'enterprise',
    name: 'Enterprise Plan',
    price: 119,
    decimal: '99',
    perks: [
      'Digital records, always accessible',
      'Advanced reporting',
      'Priority support',
      'Custom permissions'
    ]
  },
  {
    id: 'premium',
    name: 'Premium Plan',
    price: 149,
    decimal: '99',
    perks: [
      'Digital records, always accessible',
      'Full analytics dashboard',
      'Dedicated account manager',
      'Automation tools'
    ]
  }
]

export default function PlanSection() {
  const [activePlan, setActivePlan] = useState<string>('basic')

  return (
    <div className={styles.bodyRight}>
      <h3 className={styles.rightTitle}>Plan</h3>
      <p className={styles.rightSubtitle}>
        Pick a Billing Plan that suits you
      </p>
      <hr />

      <div className={styles.billingPlans}>
        {plans.map((plan) => (
          <PlanCard
            key={plan.id}
            plan={plan}
            isActive={activePlan === plan.id}
            onSelect={() => setActivePlan(plan.id)}
          />
        ))}
      </div>
    </div>
  )
}

type PlanCardProps = {
  plan: Plan
  isActive: boolean
  onSelect: () => void
}

function PlanCard({ plan, isActive, onSelect }: PlanCardProps) {
  return (
    <div
      className={`${styles.plan} ${isActive ? styles.activePlan : ''}`}
    >
      <h4 className={styles.planTitle}>{plan.name}</h4>

      <p className={styles.planSubtitle}>
        Pick a Billing Plan that suits you
      </p>

      <p className={styles.planPrice}>
        ${plan.price}.
        <span className={styles.decimal}>{plan.decimal}</span>
        <span className={styles.perYear}>/year</span>
      </p>

      {plan.perks.map((perk, index) => (
        <PerkItem key={index} text={perk} />
      ))}

      <button
        className={styles.choosePlan}
        onClick={onSelect}
      >
        {isActive ? 'Selected' : 'Choose Plan'}
      </button>
    </div>
  )
}

function PerkItem({ text }: { text: string }) {
  return (
    <div className={styles.perk}>
      <CheckIcon />
      <p>{text}</p>
    </div>
  )
}

function CheckIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle
        cx="8"
        cy="8"
        r="6.6667"
        stroke="#003883"
        strokeWidth="1.5"
      />
      <path
        d="M5.33334 8.50065C5.33334 8.50065 6.40001 9.109 6.93334 10.0007C6.93334 10.0007 8.53334 6.50065 10.6667 5.33398"
        stroke="#003883"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}