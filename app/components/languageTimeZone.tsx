import Checkbox from './checkbox'
import styles from './settings.module.css'

export default function LanguageTimeZone(){
    return(
        <>
        
        <div className= {styles.bodyRight}>
                        <h3 className= {styles.rightTitle}>Language & Time Zone</h3>
                        <p className= {styles.rightSubtitle}> Manage your language and time zone preferences </p>
                        <hr/>
                        <div className= {styles.content}>
                            <div className= {styles.inputContainer}>
                                <h4>Language</h4>
                                <select>
                                    <option value="" disabled hidden>Select Preferred language</option>                                   
                                    <option>English</option>
                                    <option>French</option>
                                    <option>Yoruba</option>
                                    <option>Hausa</option>
                                </select>
                                <p>Choose the language you prefer to use nukie in</p>
                            </div>
                            <br/>
                            <div className= {styles.inputContainer}>
                                <h4>Time Zone</h4>
                                <select>
                                    <option value="" disabled hidden>Select Preferred Time Zone</option>                                   
                                    <option>GMT 0</option>
                                    <option>GMT +1</option>
                                    <option>GMT +2</option>
                                    <option>GMT +3</option>
                                </select>
                                <Checkbox label='Set Time Zone Automatically'/>
                            </div>
                        </div>
                    </div>
        
        </>
    )
}