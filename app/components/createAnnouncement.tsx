'use client'
import styles from './community.module.css'
import { useState } from 'react'

type Props = {
    setActive: React.Dispatch<React.SetStateAction<string>>
}

export default function CreateAnnouncement(){

    const [description, setDescription] = useState('');
    const [priority, setPriority] = useState('');
    const [photos, setPhotos] = useState<File[]>([]);
    
    const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
        setPhotos(Array.from(e.target.files));
    }
    }
    


    return(
        <>
        <div className= {styles.container}>
                <div className= {styles.top}>
                    <div className= {styles.titleDate}>
                        <h4 className= {styles.title}>Community / Create New Announcement</h4>
                    </div>
                    
                </div>
                <hr/>
                
                    <div className={styles.form}>
                        <div className={styles.inputContainer}>
                            <p>Announcement Title</p>
                            <input type= 'text' placeholder='e.g., Security Levy Due - February'/>
                        </div>


                        <div className={styles.inputContainer}>
                            <p>Announcement Details</p>
                            <textarea 
                                placeholder='Details' 
                                value={description}
                                onChange={e => setDescription(e.target.value)}
                            />
                        </div>

                        <div className={styles.radioContainer}>
                            <p>Priority Level</p>
                            <div className= {styles.labelGroup}>
                                <label>
                                    <input 
                                        type="radio" 
                                        name="priority" 
                                        value="urgent"
                                        checked={priority === 'urgent'}
                                        onChange={e => setPriority(e.target.value)}
                                    /> Urgent
                                </label>
                                <label>
                                    <input 
                                        type="radio" 
                                        name="priority" 
                                        value="Medium"
                                        checked={priority === 'Medium'}
                                        onChange={e => setPriority(e.target.value)}
                                    /> Normal
                                </label>
                                <label>
                                    <input 
                                        type="radio" 
                                        name="priority" 
                                        value="High"
                                        checked={priority === 'High'}
                                        onChange={e => setPriority(e.target.value)}
                                    /> High
                                </label>
                            </div>
                        </div>

                        <div className={styles.inputContainer}>
                            <p>Add Photos (optional)</p>
                            <input 
                                type="file" 
                                multiple 
                                accept="image/*"
                                onChange={handlePhotoChange}
                            />
                            {photos.length > 0 && (
                                <p>{photos.length} file(s) selected</p>
                            )}
                        </div>

                        <button type='button'>
                           Publish to Notice Board
                        </button>
                    </div>
        </div>
            
        
        </>
    )
}