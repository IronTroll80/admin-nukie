import { MdSearch } from 'react-icons/md'
import styles from './visitorActivity.module.css'
import Table, { TableColumn } from './table';
import { FaEllipsisV } from 'react-icons/fa';
import { useState } from 'react';
type Visitor = {
  id: number;
  gate: number;
  time: string;
  visitor: string;
  date: string;
  household: string;
  status: string;
};

const columns: TableColumn<Visitor>[] = [
  { key: 'gate', header: 'Gate', sortable: true },
  { key: 'time', header: 'Time', sortable: true },
  { key: 'visitor', header: 'Visitor', sortable: true },
  { key: 'date', header: 'Date', sortable: true },
  { key: 'household', header: 'Household', sortable: true },
  {
    key: 'status',
    header: 'Status',
    sortable: true,
    render: (value: string) => (
      <span style={{ color: value === 'Active' ? 'green' : 'red' }}>{value}</span>
    ),
  },
];

const data: Visitor[] = [
  { id: 1, gate: 4, time: '12:30PM', visitor: 'Tunde Megida', date: '23/06/2026', household: 'Regular text column', status: 'Active' },
  { id: 2, gate: 4, time: '12:30PM', visitor: 'Sandor Clegane', date: '23/06/2026', household: 'Regular text column', status: 'Active' },
  { id: 3, gate: 3, time: '12:30PM', visitor: 'Tunde Megida', date: '23/06/2026', household: 'Regular text column', status: 'Inactive' },
  { id: 4, gate: 1, time: '12:30PM', visitor: 'Jon Snow', date: '23/06/2026', household: 'Regular text column', status: 'Active' },
  { id: 5, gate: 3, time: '12:30PM', visitor: 'Sandor Clegane', date: '23/06/2026', household: 'Regular text column', status: 'Active' },
  { id: 6, gate: 4, time: '12:30PM', visitor: 'Sandor Clegane', date: '23/06/2026', household: 'Regular text column', status: 'Active' },
  { id: 7, gate: 3, time: '12:30PM', visitor: 'Jon Snow', date: '23/06/2026', household: 'Regular text column', status: 'Inactive' },
  { id: 8, gate: 2, time: '12:30PM', visitor: 'Tunde Megida', date: '23/06/2026', household: 'Regular text column', status: 'Active' },
  { id: 9, gate: 3, time: '12:30PM', visitor: 'Jon Snow', date: '23/06/2026', household: 'Regular text column', status: 'Inactive' },
  { id: 10, gate: 1, time: '12:30PM', visitor: 'Sandor Clegane', date: '23/06/2026', household: 'Regular text column', status: 'Active' },
];


export default function VisitorActivity(){

    const [showActions, setShowActions] = useState(false);

    return(
        <>
        
            <div className= {styles.container}>
                <div className= {styles.top}>
                    <div className= {styles.titleDate}>
                        <h4 className= {styles.title}>Visitor Activity</h4>
                    </div>
                    
                </div>
                <hr/>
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
                                <h4>20</h4>
                                <p>Expected</p>
                            </div>

                            <div className={styles.statItemFooting}>
                                <p className={styles.seeDetails}> See all </p>
                            </div>
                        </div>
                        <div className={styles.statItem}>
                            <div className={styles.statItemBody}>
                                <h4>15</h4>
                                <p>Inside Now</p>
                            </div>

                            <div className={styles.statItemFooting}>
                                <p className={styles.seeDetails}> See all </p>
                            </div>
                        </div>
                        <div className={styles.statItem}>
                            <div className={styles.statItemBody}>
                                <h4>235</h4>
                                <p>Checked Out</p>
                            </div>

                            <div className={styles.statItemFooting}>
                                <p className={styles.seeDetails}> See all </p>
                            </div>
                        </div>
                </div>
                <Table
                                columns={columns}
                                data={data}
                                selectable
                                rowActions={(row) => <button><FaEllipsisV /></button>}
                              />
                </div>
        
        </>
    )
}