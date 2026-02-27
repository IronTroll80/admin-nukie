'use client'
import AnnouncementCard from './announcementCard'
import styles from './community.module.css'

type Props = {
    setActive: React.Dispatch<React.SetStateAction<string>>
}

export default function Community({ setActive }: Props){

    const pages = ['←', '1', '2', '3','4','→'] 
    


    return(
        <>
        <div className= {styles.container}>
                <div className= {styles.top}>
                    <div className= {styles.titleDate}>
                        <h4 className= {styles.title}>Community</h4>
                    </div>
                    
                </div>
                <hr/>
                
                <>
                    <div className= {styles.topContainer}>
                        <div className={styles.statItem}>
                            <div className={styles.statItemBody}>
                                <h4>270</h4>
                                <p>Today</p>
                            </div>

                            <div className={styles.statItemFooting}>
                                <p className={styles.seeDetails}> See all </p>
                            </div>
                        </div>
                        <div className={styles.statItem}>
                            <div className={styles.statItemBody}>
                                <h4>270</h4>
                                <p>Today</p>
                            </div>

                            <div className={styles.statItemFooting}>
                                <p className={styles.seeDetails}> See all </p>
                            </div>
                        </div>
                        <div className={styles.statItem}>
                            <div className={styles.statItemBody}>
                                <h4>270</h4>
                                <p>Today</p>
                            </div>

                            <div className={styles.statItemFooting}>
                                <p className={styles.seeDetails}> See all </p>
                            </div>
                        </div>
                        <div className={styles.statItem}>
                            <div className={styles.statItemBody}>
                                <h4>270</h4>
                                <p>Today</p>
                            </div>

                            <div className={styles.statItemFooting}>
                                <p className={styles.seeDetails}> See all </p>
                            </div>
                        </div>
                    </div>
                    <button className= {styles.createBill}>Create New Bill +</button>
                    <div className= {styles.sections}>
                        <div className= {styles.announcements}>
                            <div className= {styles.announceTop}>
                                <h4>Recent Announcements</h4>
                                <button className= {styles.addNew} onClick={()=>{setActive('item10')}}>Add New +</button>
                            </div>
                            <div className= {styles.announceBody}>
                                <AnnouncementCard
                                    title="Security Levy Due - Jan 2026"
                                    author="Admin"
                                    type="urgent"
                                    onClick={() => console.log('clicked')}
                                    setActive={setActive}
                                    />

                                    <AnnouncementCard
                                    title="Community Clean-up Day"
                                    author="Admin"
                                    type="normal"
                                    setActive={setActive}
                                    />
                            </div>
                        </div>
                        <div className= {styles.pending}>
                            <h4 className= {styles.pendingTitle}>Pending Approval</h4>
                            <div className= {styles.pendingPosts}>
                                <div className= {styles.post}>
                                    <div>
                                        <h3>Plumber Services Available</h3>
                                        <p>by Ademola Lookman • Flat 12B</p>
                                    </div>
                                    <span>See Details</span>
                                </div>
                                <div className= {styles.post}>
                                    <div>
                                        <h3>Plumber Services Available</h3>
                                        <p>by Ademola Lookman • Flat 12B</p>
                                    </div>
                                    <span>See Details</span>
                                </div>
                                <div className= {styles.post}>
                                    <div>
                                        <h3>Plumber Services Available</h3>
                                        <p>by Ademola Lookman • Flat 12B</p>
                                    </div>
                                    <span>See Details</span>
                                </div>
                                <br/>
                                <br/>
                            </div>
                        </div>
                    </div>
                    <div className= {styles.allPosts}>
                        <div className= {styles.allPostsTop}>
                            <h3>All Posts</h3>
                            <div>
                            <p> 
                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M4 8H12M2 4H14M6 12H10" stroke="black" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round"/>
                                    </svg>
                                    Filter
                                </p>
                            <p className= {styles.export}>
                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M11.6518 6.00737C11.6567 6.00735 11.6617 6.00734 11.6667 6.00734C13.3236 6.00734 14.6667 7.35295 14.6667 9.01284C14.6667 10.5599 13.5 11.8339 12 12M11.6518 6.00737C11.6617 5.89737 11.6667 5.78597 11.6667 5.67339C11.6667 3.64463 10.0251 2 8.00004 2C6.0822 2 4.50826 3.47511 4.34699 5.35461M11.6518 6.00737C11.5836 6.76506 11.2858 7.4564 10.8286 8.01101M4.34699 5.35461C2.65603 5.51582 1.33337 6.94261 1.33337 8.6789C1.33337 10.2945 2.47855 11.6421 4.00004 11.9515M4.34699 5.35461C4.45221 5.34458 4.55886 5.33945 4.66671 5.33945C5.41726 5.33945 6.10987 5.58796 6.66703 6.00734" stroke="black" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                        <path d="M8.00004 14L8.00004 8.66667M8.00004 14C7.53322 14 6.66106 12.6705 6.33337 12.3333M8.00004 14C8.46686 14 9.33902 12.6705 9.66671 12.3333" stroke="black" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                    </svg>
                                    Export
                                </p>
                            </div>
                        </div>
                        <div className= {styles.allPostsSort}>
                            <p>All</p>
                            <p>Goods & Services</p>
                            <p>Lost & Found</p>
                        </div>
                        <div className= {styles.announceBody}>
                             <AnnouncementCard
                                    title="Plumber Services Availabe"
                                    author="Ademola Lookman • Flat 12B • 3h ago"
                                    type="lost"
                                    setActive={setActive}
                            />
                            <AnnouncementCard
                                    title="Brown Dog Found"
                                    author="Ademola Lookman • Flat 12B • 3h ago"
                                    type="goods"
                                    setActive={setActive}
                            />
                        </div>
                        <div className= {styles.pagination}>
                            {pages.map(page =>(
                                <p key={page} className= {styles.page}>
                                    {page}
                                </p>
                            ))}
                        </div>                   
                    </div>
                </>
        </div>
            
        
        </>
    )
}