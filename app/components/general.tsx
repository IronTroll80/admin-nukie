import styles from './settings.module.css'

export default function General (){
    return(
        <>
         <div className= {styles.bodyRight}>
                        <h3 className= {styles.rightTitle}>General</h3>
                        <p className= {styles.rightSubtitle}> Manage your language and time zone preferences </p>
                        <hr/>
                        <div className= {styles.content}>
                            <div className= {styles.inputContainerGroup}>
                                <div className= {styles.inputContainer}>
                                    <h4>First Name</h4>
                                    <input type='text' placeholder='First Name' defaultValue={'Admin'}/>
                                </div>
                                <div className= {styles.inputContainer}>
                                    <h4>Last Name</h4>
                                    <input type='text' placeholder='Last Name' defaultValue={'Estate'}/>
                                </div>
                            </div>
                            <br/>
                            <div className= {styles.inputContainer}>
                                    <h4>Email</h4>
                                    <input type='email' placeholder='Email' defaultValue={'adminestate@somethingmail.com'}/>
                            </div>
                            <br/>
                            <div className= {styles.inputContainer}>
                                    <h4>Phone Number</h4>
                                    <input type='text' placeholder='Phone Number' defaultValue={'+234 812 786 2562'}/>
                            </div>
                        </div>
                    </div>
        
        </>
    )
}