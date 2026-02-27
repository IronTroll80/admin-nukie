
'use client'

import { ReactEventHandler, useState } from 'react';
import styles from './settings.module.css'
import Checkbox from './checkbox';
import { FaX } from 'react-icons/fa6';
import PlanSection from './planSection';
import General from './general';
import Permissions from './userPermissions';
import Notifications from './notifications';
import LanguageTimeZone from './languageTimeZone';

export default function Settings() {

    const [active, setActive] = useState('general')

    const selectOption = (e: React.MouseEvent<HTMLParagraphElement>) => {
        setActive(e.currentTarget.textContent.toLowerCase() || "");
    };

    const options = ['General', 'User Permissions', 'Team', 'Plan & Billing', 'Notification', 'Language & Time Zone']
    
    return(
        <>
        
            <div className= {styles.container}>
                <div className= {styles.top}>
                    <div className= {styles.titleDate}>
                        <h4 className= {styles.title}>Settings</h4>
                        <p className={styles.subtitle}>
                            Customize settings to match your workflow 
                        </p>
                        
                    </div>
                    <div className= {styles.buttonGroup}>
                        <button className= {styles.cancel}>Cancel</button>
                        <button className= {styles.save}>Save</button>
                    </div>
                </div>
                <hr/>
                <div className={styles.body}>
                    <div className= {styles.bodyLeft}>
                        {options.map(option=>(
                            <p 
                            key={option} 
                            onClick={selectOption} 
                            className = {active === option.toLowerCase() ? styles.activeOption : ''}>
                            {option}

                            </p>
                        ))}
                    </div>
                   
                    
                    {active === 'general' && <General/>}  
                    {active === 'user permissions' && <Permissions/>}
                    {active === 'team' && ''}
                    {active === 'plan & billing' && <PlanSection/>}
                    {active === 'notification' && <Notifications/>}
                    {active === 'language & time zone' && <LanguageTimeZone/>}
                    
                    
                </div>
            </div>

                
        </>
    )
}