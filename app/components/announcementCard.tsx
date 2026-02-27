import styles from './announcementCard.module.css'

type AnnouncementType = 'urgent' | 'goods' | 'lost' | 'normal'

type AnnouncementCardProps = {
  title: string
  author: string
  type: AnnouncementType
  buttonText?: string
  onClick?: () => void
  setActive: React.Dispatch<React.SetStateAction<string>>
}

export default function AnnouncementCard({
  title,
  author,
  type,
  buttonText = 'View Details',
  onClick,
  setActive
}: AnnouncementCardProps ) {

  const getTagLabel = () => {
    switch (type) {
      case 'urgent':
        return 'Urgent'
      case 'goods':
        return 'Goods & Services'
      case 'lost':
        return 'Lost & Found'
      case 'normal':
        return 'Normal'
      default:
        return ''
    }
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.announcementItem}>
        <div className={`${styles.bar} ${styles[type]}`}></div>

        <div className={styles.announcementItemContent}>
          <h4>{title}</h4>
          <p>by {author}</p>

          <div>
            <span className={`${styles.tag} ${styles[type]}`}>
              {getTagLabel()}
            </span>

            <button onClick={()=>{setActive('item11')}}>
              {buttonText}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}