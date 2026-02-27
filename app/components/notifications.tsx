import { useState } from 'react';
import Checkbox from './checkbox'
import styles from './settings.module.css'

export default function Notifications (){

    const [isOn, setIsOn] = useState(false);
    const handleToggle = () => setIsOn(!isOn);

    return(
        <>
        
             <div className= {styles.bodyRight}>
                        <h3 className= {styles.rightTitle}>Notifications</h3>
                        <p className= {styles.rightSubtitle}> 
                            {new Date().toLocaleDateString('en-US', {
                            weekday: 'long',
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                            })}
                        </p>
                        <hr/>
                        <div className= {styles.content}>
                            <div className= {styles.topContent}>
                                <div className= {styles.topText}>
                                    <h4>Email Notifications</h4>
                                    <p>Configure email notifications</p>
                                </div>
                                 <button
                                    className={`${styles.toggle} ${isOn ? styles.on : ''}`}
                                    onClick={handleToggle}
                                    >
                                    <span className={styles.knob}></span>
                                    </button>
                            </div>
                            <div className= {styles.configureGroup}>
                                <Checkbox label = "News and Update Settings" sub='Dispute with resident Flat 8C. Contact Admin'/>
                                <Checkbox label = "Tips and Tutorials" sub='Dispute with resident Flat 8C. Contact Admin'/>
                                <Checkbox label = "Offers and Promotion" sub='Dispute with resident Flat 8C. Contact Admin'/>
                            </div>
                        </div>
                    </div>
        
        </>
    )
}