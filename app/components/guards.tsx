import { FaEllipsisV, FaHome } from 'react-icons/fa';
import DashBoardCard from './dashboardCard'
import styles from './guards.module.css'
import  Table, { TableColumn } from './table';

type Guard = {
  id: number;
  name: string;
  gateAssigned: number;
  lastActive: string;
  status: string;
};

const columns: TableColumn<Guard>[] = [
  { key: 'name', header: 'Name', sortable: true },
  { key: 'gateAssigned', header: 'Gate Assigned', sortable: true },
  { key: 'lastActive', header: 'Last Active', sortable: true },
  {
    key: 'status',
    header: 'Status',
    sortable: true,
    render: (value: string) => (
      <span style={{ color: value === 'Active' ? 'green' : 'red' }}>
        {value}
      </span>
    ),
  },
];

const data: Guard[] = [
  { id: 1, name: 'Tunde Megida', gateAssigned: 4, lastActive: 'Regular text column', status: 'Active' },
  { id: 2, name: 'Sandor Clegane', gateAssigned: 4, lastActive: 'Regular text column', status: 'Active' },
  { id: 3, name: 'Tunde Megida', gateAssigned: 3, lastActive: 'Regular text column', status: 'Inactive' },
  { id: 4, name: 'Jon Snow', gateAssigned: 1, lastActive: 'Regular text column', status: 'Active' },
  { id: 5, name: 'Sandor Clegane', gateAssigned: 3, lastActive: 'Regular text column', status: 'Active' },
  { id: 6, name: 'Sandor Clegane', gateAssigned: 4, lastActive: 'Regular text column', status: 'Active' },
  { id: 7, name: 'Jon Snow', gateAssigned: 3, lastActive: 'Regular text column', status: 'Inactive' },
  { id: 8, name: 'Tunde Megida', gateAssigned: 2, lastActive: 'Regular text column', status: 'Active' },
  { id: 9, name: 'Jon Snow', gateAssigned: 3, lastActive: 'Regular text column', status: 'Inactive' },
  { id: 10, name: 'Sandor Clegane', gateAssigned: 1, lastActive: 'Regular text column', status: 'Active' },
];

export default function Guards(){
    return(
        <>
        
        <div className= {styles.container}>
            <div className= {styles.top}>
                    <div className= {styles.titleDate}>
                        <h4 className= {styles.title}>Guards</h4>
                        <p className={styles.subtitle}>
                         
                        </p>
                        <hr/>
                    </div>
            </div>
            <div className= {styles.statCards}>
                <DashBoardCard
                    icon={<FaHome size={18} />}
                    title="Guards"
                    value={14}
                    subtitle="Active"
                    pendingValue="+3"
                    pendingLabel="Pending"
                    footerAction={
                       <button className='footingButton'>
                        Create New Guard Account +
                        </button>}
                    />
            </div>
            <Table
                        columns={columns}
                        data={data}
                        selectable
                        rowActions={(row) => <button><FaEllipsisV fontWeight={400} /></button>}
                        title='All Guards'
                        sortTabs={['All', 'Active', 'Suspended']}
                      />
        </div>
        
        </>
    )
}