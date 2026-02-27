import { ReactNode } from 'react'
import styles from './statCard.module.css'



export type ActivityType =
  | 'checkin'
  | 'checkout'
  | 'incident'
  | 'household'

export interface ActivityItem {
  id: string
  type: ActivityType
  title: string
  time: string
  description: string
}

export interface StatCardProps {
  sectionName: string
  activities: ActivityItem[]
}


function getActivityIcon(type: ActivityType): ReactNode {
  switch (type) {
    case 'checkin':
      return <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M3.75 16.4999V4.49988C3.75 3.08566 3.75 2.37856 4.18934 1.93922C4.62868 1.49988 5.33579 1.49988 6.75 1.49988H11.25C12.6642 1.49988 13.3713 1.49988 13.8107 1.93922C14.25 2.37856 14.25 3.08566 14.25 4.49988V16.4999" stroke="black" strokeWidth="1.5" strokeLinecap="round"/>
<path d="M2.25 16.4999H15.75" stroke="black" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
<path d="M12 9.74988L12 8.24988" stroke="black" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>

    case 'checkout':
      return <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M2.25 6.15324C2.25 4.59838 2.25 3.82094 2.51821 3.18954C2.74225 2.66213 3.09585 2.20943 3.54143 1.87957C4.07485 1.48466 4.79073 1.34559 6.22249 1.06745C7.7113 0.778218 8.45571 0.633603 9.03504 0.864058C9.5163 1.0555 9.92179 1.41708 10.1842 1.88875C10.5 2.45654 10.5 3.26496 10.5 4.88179V11.6182C10.5 13.235 10.5 14.0435 10.1842 14.6112C9.92179 15.0829 9.5163 15.4445 9.03504 15.6359C8.45571 15.8664 7.7113 15.7218 6.22249 15.4326C4.79073 15.1544 4.07485 15.0153 3.54143 14.6204C3.09585 14.2906 2.74225 13.8379 2.51821 13.3105C2.25 12.6791 2.25 11.9016 2.25 10.3468V6.15324Z" stroke="#141B34" strokeWidth="1.5"/>
<path d="M10.5 14.0987C11.5855 14.2115 13.05 14.5587 13.8282 13.5664C14.25 13.0284 14.25 12.209 14.25 10.57V5.92998C14.25 4.29104 14.25 3.47157 13.8282 2.93364C13.05 1.94131 11.5855 2.28846 10.5 2.40133" stroke="#141B34" strokeWidth="1.5"/>
<path d="M8.25 9L8.25 7.5" stroke="black" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
<path d="M13.5 14.0449L15.75 14.0449" stroke="#141B34" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
<path d="M0.75 14.25H3" stroke="black" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>

    case 'incident':
      return <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M3.55528 10.7764L5.02013 9.73619C5.43334 9.44276 5.85229 9.24613 6.33025 9.11885C6.87901 8.97272 7.125 8.67327 7.125 8.03327C7.125 6.40971 10.875 6.23695 10.875 8.03327C10.875 8.67327 11.121 8.97272 11.6697 9.11885C12.1515 9.24715 12.5699 9.44509 12.9799 9.73619L14.4447 10.7764C15.1075 11.2471 15.416 11.4746 15.5881 11.8364C15.75 12.1768 15.75 12.576 15.75 13.3743C15.75 14.8096 15.75 15.5272 15.3481 15.9873C14.8614 16.5445 13.596 16.4966 12.8188 16.4966H5.18125C4.40398 16.4966 3.16432 16.5739 2.65185 15.9873C2.25 15.5272 2.25 14.8096 2.25 13.3743C2.25 12.576 2.25 12.1768 2.41188 11.8364C2.58394 11.4746 2.89247 11.2471 3.55528 10.7764Z" stroke="black" strokeWidth="1.5"/>
<path d="M10.5 12.75C10.5 13.5784 9.82843 14.25 9 14.25C8.17157 14.25 7.5 13.5784 7.5 12.75C7.5 11.9216 8.17157 11.25 9 11.25C9.82843 11.25 10.5 11.9216 10.5 12.75Z" stroke="black" strokeWidth="1.5"/>
<path d="M5.22011 2.77329C4.23128 3.05561 3.52038 3.40584 2.86984 3.82842C1.83989 4.49745 1.39832 5.70303 1.51955 6.86635C1.57079 7.35801 1.96548 7.5931 2.42317 7.46592C2.77089 7.36928 3.11916 7.27523 3.46471 7.17273C4.47529 6.87298 4.71299 6.50859 4.85343 5.47413L5.22011 2.77329ZM5.22011 2.77329C7.66394 2.07557 10.3361 2.07557 12.7799 2.77329M12.7799 2.77329C13.7687 3.05561 14.4796 3.40584 15.1302 3.82842C16.1601 4.49745 16.6017 5.70303 16.4804 6.86635C16.4292 7.35801 16.0345 7.5931 15.5768 7.46592C15.2291 7.36928 14.8808 7.27523 14.5353 7.17273C13.5247 6.87298 13.287 6.50859 13.1466 5.47413L12.7799 2.77329Z" stroke="black" strokeWidth="1.5" strokeLinejoin="round"/>
            </svg>

    case 'household':
      return <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M3.55528 10.7764L5.02013 9.73619C5.43334 9.44276 5.85229 9.24613 6.33025 9.11885C6.87901 8.97272 7.125 8.67327 7.125 8.03327C7.125 6.40971 10.875 6.23695 10.875 8.03327C10.875 8.67327 11.121 8.97272 11.6697 9.11885C12.1515 9.24715 12.5699 9.44509 12.9799 9.73619L14.4447 10.7764C15.1075 11.2471 15.416 11.4746 15.5881 11.8364C15.75 12.1768 15.75 12.576 15.75 13.3743C15.75 14.8096 15.75 15.5272 15.3481 15.9873C14.8614 16.5445 13.596 16.4966 12.8188 16.4966H5.18125C4.40398 16.4966 3.16432 16.5739 2.65185 15.9873C2.25 15.5272 2.25 14.8096 2.25 13.3743C2.25 12.576 2.25 12.1768 2.41188 11.8364C2.58394 11.4746 2.89247 11.2471 3.55528 10.7764Z" stroke="black" strokeWidth="1.5"/>
<path d="M10.5 12.75C10.5 13.5784 9.82843 14.25 9 14.25C8.17157 14.25 7.5 13.5784 7.5 12.75C7.5 11.9216 8.17157 11.25 9 11.25C9.82843 11.25 10.5 11.9216 10.5 12.75Z" stroke="black" strokeWidth="1.5"/>
<path d="M5.22011 2.77329C4.23128 3.05561 3.52038 3.40584 2.86984 3.82842C1.83989 4.49745 1.39832 5.70303 1.51955 6.86635C1.57079 7.35801 1.96548 7.5931 2.42317 7.46592C2.77089 7.36928 3.11916 7.27523 3.46471 7.17273C4.47529 6.87298 4.71299 6.50859 4.85343 5.47413L5.22011 2.77329ZM5.22011 2.77329C7.66394 2.07557 10.3361 2.07557 12.7799 2.77329M12.7799 2.77329C13.7687 3.05561 14.4796 3.40584 15.1302 3.82842C16.1601 4.49745 16.6017 5.70303 16.4804 6.86635C16.4292 7.35801 16.0345 7.5931 15.5768 7.46592C15.2291 7.36928 14.8808 7.27523 14.5353 7.17273C13.5247 6.87298 13.287 6.50859 13.1466 5.47413L12.7799 2.77329Z" stroke="black" strokeWidth="1.5" strokeLinejoin="round"/>
            </svg>

    default:
      return null
  }
}


export default function StatCard({
  sectionName,
  activities,
}: StatCardProps) {
  return (
    <div className={styles.container}>
      <h4 className={styles.sectionName}>{sectionName}</h4>

      <div className={styles.body}>
        {activities.map((activity) => (
          <div key={activity.id} className={styles.bodyItem}>
            <div className={styles.topSection}>
              <div className={styles.topSectionLeft}>
                {getActivityIcon(activity.type)}
                <h3 className={styles.title}>{activity.title}</h3>
              </div>
              <p className={styles.time}>{activity.time}</p>
            </div>

            <p className={styles.subtitle}>
              {activity.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}