'use client'

import styles from './incidents.module.css'

type Severity = 'high' | 'medium' | 'low'

type IncidentCardProps = {
  severity: Severity
  title: string
  description: string
  reporter: string
  date: string
}

function IncidentCard({
  severity,
  title,
  description,
  reporter,
  date,
}: IncidentCardProps) {
  return (
    <div className={styles.incident}>
      <p className={`${styles.status} ${styles[severity]}`}>
        {severity.charAt(0).toUpperCase() + severity.slice(1)}
      </p>

      <h4 className={styles.title}>{title}</h4>

      <p className={styles.subtitle}>{description}</p>

      <p className={styles.reporter}>
        <span>Reported By:</span> {reporter}
      </p>

      <p className={styles.date}>
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M2.6665 4.6665L2.6665 13.9998"
            stroke="#52545B"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M7.83822 2.60576C5.63474 1.48332 3.90067 2.14096 3.03601 2.8128C2.88016 2.9339 2.80223 2.99445 2.73437 3.13312C2.6665 3.27178 2.6665 3.40092 2.6665 3.6592V9.82128C3.31297 9.08948 5.25236 7.9552 7.83822 9.27243C10.1492 10.4496 12.1159 9.96161 13.0463 9.45302C13.1754 9.38245 13.2399 9.34717 13.2865 9.26855C13.3332 9.18993 13.3332 9.10459 13.3332 8.93392V3.91593C13.3332 3.36359 13.3332 3.08742 13.2016 2.98737C13.07 2.88732 12.7622 2.97267 12.1466 3.14336C11.0932 3.43546 9.56139 3.48355 7.83822 2.60576Z"
            stroke="#52545B"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        {date}
      </p>

      <button>View Details</button>
    </div>
  )
}

export default function Incidents() {
  return (
    <div className={styles.container}>
      <div className={styles.top}>
        <div className={styles.titleDate}>
          <h4 className={styles.pageTitle}>Incidents</h4>
          <hr />
        </div>
      </div>
    <div className= {styles.incidentsTab}> 
        <div className= {styles.incidentsTabTop}>
             <h3>All Incidents</h3>
             <div> 
                <p> 
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"> 
                        <path d="M4 8H12M2 4H14M6 12H10" stroke="black" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round"/> 
                    </svg>
                     Sort 
                </p> 
                <p> 
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"> 
                    <path d="M4 8H12M2 4H14M6 12H10" stroke="black" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round"/> 
                    </svg> Filter 
                </p> 
                <button className= {styles.addNew}> 
                    Add New +
                </button> 
                </div> 
            </div>
    </div>
      <div className={styles.content}>
        <div className={styles.statusSection}>
          <p className={styles.statusSectionTitle}>
            <svg className={styles.dot} width="8" height="8" viewBox="0 0 8 8">
              <circle cx="4" cy="4" r="4" />
            </svg>
            Open
          </p>

          <IncidentCard
            severity="high"
            title="Property Damage"
            description="Dispute with resident Flat 8C. Contact Admin before entry."
            reporter="Taiwo Adebayo (Guard)"
            date="Jan 15, 2026"
          />

          <IncidentCard
            severity="medium"
            title="Noise Complaint"
            description="Loud music reported in Flat 5A."
            reporter="Security Team"
            date="Jan 14, 2026"
          />
          <IncidentCard
            severity="medium"
            title="Noise Complaint"
            description="Loud music reported in Flat 5A."
            reporter="Security Team"
            date="Jan 14, 2026"
          />
        </div>

        <div className={styles.statusSection}>
          <p className={`${styles.statusSectionTitle} ${styles.inProgress}`}>
            <svg className={styles.dot} width="8" height="8" viewBox="0 0 8 8">
              <circle cx="4" cy="4" r="4" />
            </svg>
            In Progress
          </p>

          <IncidentCard
            severity="medium"
            title="Water Leakage"
            description="Leak from upper apartment under inspection."
            reporter="Maintenance Team"
            date="Jan 13, 2026"
          />
          <IncidentCard
            severity="medium"
            title="Water Leakage"
            description="Leak from upper apartment under inspection."
            reporter="Maintenance Team"
            date="Jan 13, 2026"
          />
        </div>

        <div className={styles.statusSection}>
          <p className={`${styles.statusSectionTitle} ${styles.closed}`}>
            <svg className={styles.dot} width="8" height="8" viewBox="0 0 8 8">
              <circle cx="4" cy="4" r="4" />
            </svg>
            Closed
          </p>

          <IncidentCard
            severity="low"
            title="Parking Issue"
            description="Vehicle relocated successfully."
            reporter="Estate Manager"
            date="Jan 10, 2026"
          />
          <IncidentCard
            severity="low"
            title="Parking Issue"
            description="Vehicle relocated successfully."
            reporter="Estate Manager"
            date="Jan 10, 2026"
          />
          <IncidentCard
            severity="low"
            title="Parking Issue"
            description="Vehicle relocated successfully."
            reporter="Estate Manager"
            date="Jan 10, 2026"
          />
        </div>
      </div>
    </div>
  )
}