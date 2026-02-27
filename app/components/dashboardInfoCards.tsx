'use client'

import {FaDoorOpen } from 'react-icons/fa6'
import styles from './dashboardInfoCards.module.css'
import { useState } from 'react'
import DashboardCard from './dashboardCard'
import StatCard, { ActivityItem } from './statCard'
import VisitorTraffic from './visitorTraffic'
import DashBoardCard from './dashboardCard'
import { FaHome } from 'react-icons/fa'
import { GiRotaryPhone } from 'react-icons/gi'
import { CiMoneyBill } from 'react-icons/ci'

type VisitorFeedProps = {
    setActive: React.Dispatch<React.SetStateAction<string>>
}

const activities: ActivityItem[] = [
  {
    id: '1',
    type: 'checkin',
    title: 'Check In',
    time: '2:45pm',
    description: 'Ademola Lookman checked into Flat 12B',
  },
  {
    id: '2',
    type: 'checkout',
    title: 'Check Out',
    time: '2:45pm',
    description: 'Ademola Lookman checked into Flat 12B',
  },
  {
    id: '3',
    type: 'incident',
    title: 'Incident Reported',
    time: '2:45pm',
    description: 'Incident Reported at Gate 2',
  },
  {
    id: '4',
    type: 'household',
    title: 'Household Update',
    time: '2:45pm',
    description:
      'Ademola Lookman added a new household member in Flat 12B.',
  },
]


export default function DashboardInfoCards({ setActive }: VisitorFeedProps) {

    const [showVisitor, setShowVisitor] = useState(true)
    console.log(DashboardCard)

    return(
        <>
        
            <div className= {styles.container}>
                <div className= {styles.top}>
                    <div className= {styles.titleDate}>
                        <h4 className= {styles.title}>Dashboard</h4>
                        <p className={styles.subtitle}>
                            Here's what's happening at Jubilee Estate today 
                        </p>
                    </div>
                </div>
                <hr/>
                <div className= {styles.visitContainer}>
                    {showVisitor &&
                        <div className= {styles.visits}>
                        <DashBoardCard
                                            icon={<FaHome size={18} />}
                                            title="Households"
                                            value={145}
                                            subtitle="Active"
                                            pendingValue="+3"
                                            pendingLabel="Pending"
                                            footerAction={
                                                <p className= 'seeDetails'> See Details </p>}
                                            />
                                        <DashBoardCard
                                            icon={<FaDoorOpen size={18} />}
                                            title="Visitors"
                                            value={14}
                                            subtitle="Active"
                                            pendingValue="+3"
                                            pendingLabel="Expected"
                                            footerAction={
                                                <p className= 'seeDetails'> See Details </p>}
                                            />
                                        <DashBoardCard
                                            icon={<GiRotaryPhone size={18} />}
                                            title="Incidents"
                                            value={2}
                                            subtitle="Active"
                                            pendingValue="+2"
                                            pendingLabel="Resolved"
                                            footerAction={
                                                <p className= 'seeDetails'> See Details </p>}
                                            />
                                        <DashBoardCard
                                            icon={<CiMoneyBill size={18} />}
                                            title="Dues"
                                            value={2}
                                            subtitle="Active"
                                            pendingValue="N2.3M of N2.7M"
                                            pendingLabel=""
                                            footerAction={
                                                <p className= 'seeDetails'> See Details </p>}
                                            />
                        </div>
                    }
                </div>
                <div className= {styles.content}>
                    <div className= {styles.visitTraffic}>
                    <VisitorTraffic/>
                    </div>
                    
                    <div className= {styles.statCards}>
                        <StatCard
                        sectionName="Recent Activity"
                        activities={activities}
                        />
                    
                        <StatCard
                        sectionName="Recent Activity"
                        activities={activities}
                        />
                    </div>
                </div>
            </div>
            
        
        </>
    )
}