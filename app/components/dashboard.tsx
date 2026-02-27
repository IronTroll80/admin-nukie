'use client'

import { useState, useRef } from 'react'
import Image from 'next/image'
import styles from './dashboard.module.css'
import Header from './header'
import DashboardInfoCards from './dashboardInfoCards'
import Households from './houseHolds'
import Settings from './settings'
import Community from './community'
import CreateAnnouncement from './createAnnouncement'
import BillsDues from './billsDues'
import VisitorActivity from './visitorActivity'
import Guards from './guards'
import Incidents from './incidents'

export default function Dashboard() {

    const [active, setActive] = useState<string>('item1')
    const [isOpen, setIsOpen] = useState(false)

    const startX = useRef<number | null>(null)
    const currentX = useRef<number | null>(null)
    const isEdgeSwipe = useRef(false)

    const handleTouchStart = (e: React.TouchEvent) => {
        startX.current = e.touches[0].clientX
        isEdgeSwipe.current = startX.current < 20 
    }

    const handleTouchMove = (e: React.TouchEvent) => {
        if (!isEdgeSwipe.current && !isOpen) return
        currentX.current = e.touches[0].clientX
    }

    const handleTouchEnd = () => {
        if (startX.current !== null && currentX.current !== null) {
            const diff = currentX.current - startX.current

            if (!isOpen && isEdgeSwipe.current && diff > 70) {
                setIsOpen(true)
            } else if (isOpen && diff < -70) {
                setIsOpen(false)
            }
        }

        startX.current = null
        currentX.current = null
        isEdgeSwipe.current = false
    }

    const navItems1 = [
        { id: 'item1', label: 'Dashboard', image: '/dashboard.svg' },
        { id: 'item2', label: 'Households', image: '/household.svg'  },
        { id: 'item3', label: 'Guards', image: '/guards.svg' },
        { id: 'item4', label: 'Visitor Activity', image: '/door2.svg' },
        { id: 'item5', label: 'Bills & Dues', image: '/bills.svg' },
        { id: 'item6', label: 'Incidents', image: '/incidents.svg' },
        { id: 'item7', label: 'Community', image: '/community.svg' },
    ]

    const navItems2 = [
        { id: 'item8', label: 'Settings' , image: '/settings.svg'},
        { id: 'item9', label: 'Log Out' , image: '/logout.svg'},
    ]

    console.log(active)

    return (
        <div className={styles.container}
             onTouchStart={handleTouchStart}
             onTouchMove={handleTouchMove}
             onTouchEnd={handleTouchEnd}
        >
            <div className={styles.content}>
                {isOpen && (
                    <div 
                        className={styles.overlay}
                        onClick={() => setIsOpen(false)}
                    />
                )}
                <div className={`${styles.left} ${isOpen ? styles.open : ''}`}>
                    <div className= {styles.topLeft}>
                        <div className={styles.imageContainer}>
                            <Image src={'/logo.jpg'} alt='Logo' fill />
                        </div>

                        <div className={styles.navGroup}>
                            {navItems1.map(item => (
                                <button
                                    key={item.id}
                                    onClick={() => {
                                        setActive(item.id)
                                        setIsOpen(false)
                                    }}
                                    className={active === item.id ? styles.active : ''}
                                >
                                    <Image src={item.image} alt='icon' width={20} height={20} />
                                    {item.label}
                                </button>
                            ))}
                        </div>
                    

                    <hr />

                    <div className={styles.navGroup}>
                        {navItems2.map(item => (
                            <button
                                key={item.id}
                                onClick={() => {
                                    setActive(item.id)
                                    setIsOpen(false)
                                }}
                                className={active === item.id ? styles.active : ''}
                            >
                                <Image src={item.image} alt='icon' width={20} height={20} />
                                {item.label}
                            </button>
                        ))}
                    </div>
                </div>
                    
                    <div className={styles.gateInfo}>
                        <p className={styles.gateTitle}>Gate 1</p>
                        <p className={styles.time}>16:00</p>
                        <p className={styles.date}>Wed, Jan 21, 2025.</p>
                    </div>

                </div>

                <div className={styles.right}>
                    <Header setIsOpen={setIsOpen}/>
                    {active === 'item1' && <DashboardInfoCards setActive={setActive} />}
                    {active === 'item2' && <Households/>}
                    {active === 'item3' && <Guards/>}
                    {active === 'item4' && <VisitorActivity/>}
                    {active === 'item5' && <BillsDues/>}
                    {active === 'item6' && <Incidents/>}
                    {active === 'item7' && <Community setActive={setActive} />}
                    {active === 'item8' && <Settings/>} 
                    {active === 'item10' && <CreateAnnouncement/>} 
                </div>

            </div>
        </div>
    )
}