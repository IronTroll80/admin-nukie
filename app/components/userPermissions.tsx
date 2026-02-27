'use client'

import { useState } from 'react'
import { FaX } from 'react-icons/fa6'
import styles from './settings.module.css'
import Checkbox from './checkbox'

/* ============================= */
/* Types */
/* ============================= */

type UserPermission = {
  id: string
  count: number
  status: string
  label: string
  clickable?: boolean
}

type PermissionGroup = {
  id: string
  title: string
  description: string
  permissions: string[]
}

/* ============================= */
/* Data */
/* ============================= */

const userPermissions: UserPermission[] = [
  { id: 'admins', count: 145, status: 'Active', label: 'User Permissions' },
  {
    id: 'managers',
    count: 145,
    status: 'Active',
    label: 'User Permissions',
    clickable: true
  },
  { id: 'staff', count: 145, status: 'Active', label: 'User Permissions' },
  { id: 'guests', count: 145, status: 'Active', label: 'User Permissions' }
]

const permissionGroups: PermissionGroup[] = [
  {
    id: 'visitor',
    title: 'Visitor management',
    description: 'Control access to visitor request and verification',
    permissions: [
      'Create visitor requests',
      'Create long-term visitor pass',
      'Generate Entry and Exit codes/QR code',
      'Delete visitor history'
    ]
  },
  {
    id: 'household',
    title: 'Household management',
    description: 'Manage household members and information',
    permissions: [
      'Add Household members',
      'Remove Household members',
      'Edit member profile'
    ]
  },
  {
    id: 'billing',
    title: 'Bills & Payments',
    description: 'Access to billing and payment features',
    permissions: ['View bills and dues', 'Make payments', 'Delete']
  }
]


export default function Permissions() {
  const [showDetails, setShowDetails] = useState(false)
  const [activeUser, setActiveUser] = useState<string | null>(null)

  return (
    <>
      <div className={styles.bodyRight}>
        <h3 className={styles.rightTitle}>User Permissions</h3>
        <p className={styles.rightSubtitle}>
          Manage all user access levels and permissions
        </p>
        <hr />

        <div className={styles.users}>
          {userPermissions.map((user) => (
            <UserCard
              key={user.id}
              data={user}
              onClick={
                user.clickable
                  ? () => {
                      setActiveUser(user.id)
                      setShowDetails(true)
                    }
                  : undefined
              }
            />
          ))}
        </div>
      </div>

      {showDetails && (
        <PermissionModal onClose={() => setShowDetails(false)} />
      )}
    </>
  )
}


type UserCardProps = {
  data: UserPermission
  onClick?: () => void
}

function UserCard({ data, onClick }: UserCardProps) {
  return (
    <div className={styles.user}>
      <div className={styles.userBody}>
        <h4>{data.count}</h4>
        <p>{data.status}</p>
      </div>

      <div className={styles.userFooting}>
        <p
          className={styles.seeDetails}
          onClick={onClick}
          style={{ cursor: onClick ? 'pointer' : 'default' }}
        >
          {data.label}
        </p>
      </div>
    </div>
  )
}


type PermissionModalProps = {
  onClose: () => void
}

function PermissionModal({ onClose }: PermissionModalProps) {
  return (
    <div className={styles.overlay}>
      <div className={styles.details}>
        <button className={styles.close} onClick={onClose}>
          Close <FaX size={10} />
        </button>

        {permissionGroups.map((group) => (
          <PermissionSection key={group.id} group={group} />
        ))}

        <button
          className={styles.savePreference}
          onClick={onClose}
        >
          Save Preferences
        </button>
      </div>
    </div>
  )
}


function PermissionSection({ group }: { group: PermissionGroup }) {
  const [isOn, setIsOn] = useState(false)

  return (
    <>
      <div className={styles.content}>
        <div className={styles.topContent}>
          <div className={styles.topText}>
            <h4>{group.title}</h4>
            <p>{group.description}</p>
          </div>

          <button
            className={`${styles.toggle} ${isOn ? styles.on : ''}`}
            onClick={() => setIsOn((prev) => !prev)}
          >
            <span className={styles.knob}></span>
          </button>
        </div>

        <div className={styles.configureGroup}>
          {group.permissions.map((perm, index) => (
            <Checkbox key={index} label={perm} />
          ))}
        </div>
      </div>

      <br />
    </>
  )
}