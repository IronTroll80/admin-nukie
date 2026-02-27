'use client'

import { ReactNode } from 'react'
import styles from './dashboardCard.module.css'

type DashBoardCardProps = {
  icon: ReactNode
  title: string
  value: string | number
  subtitle?: string
  pendingValue?: string | number
  pendingLabel?: string
  footerAction?: ReactNode   // 👈 this is the key
}

export default function DashBoardCard({
  icon,
  title,
  value,
  subtitle,
  pendingValue,
  pendingLabel,
  footerAction
}: DashBoardCardProps) {

  return (
    <div className={styles.container}>
      
      <div className={styles.top}>
        {icon}
        <h4>{title}</h4>
      </div>

      <div className={styles.body}>
        <h4>{value}</h4>
        {subtitle && <p>{subtitle}</p>}
      </div>

      <div className={styles.footing}>
        
        {(pendingValue || pendingLabel) && (
          <div className={styles.pending}>
            {pendingValue && (
              <div className={styles.box}>
                {pendingValue}
              </div>
            )}
            {pendingLabel && <p>{pendingLabel}</p>}
          </div>
        )}

        
        {footerAction}

      </div>
    </div>
  )
}