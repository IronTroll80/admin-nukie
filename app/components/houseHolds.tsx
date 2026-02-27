import { FaEllipsisV, FaHome } from 'react-icons/fa';
import DashBoardCard from './dashboardCard'
import styles from './houseHolds.module.css'
import  Table, { TableColumn } from './table';

type Unit = {
  id: number;
  unit: string;
  household: string;
  members: number;
  columnHeading: string;
  status: string;
};

const columns: TableColumn<Unit>[] = [
  { key: 'unit', header: 'Unit', sortable: true },
  { key: 'household', header: 'Household', sortable: true },
  { key: 'members', header: 'Members', sortable: true },
  { key: 'columnHeading', header: 'Column heading', sortable: true },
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

const data: Unit[] = [
  { id: 1, unit: 'Flat 12B', household: 'Regular text column', members: 4, columnHeading: 'Regular text column', status: 'Active' },
  { id: 2, unit: 'Flat 8C', household: 'Regular text column', members: 4, columnHeading: 'Regular text column', status: 'Active' },
  { id: 3, unit: 'Flat 8C', household: 'Regular text column', members: 3, columnHeading: 'Regular text column', status: 'Inactive' },
  { id: 4, unit: 'Flat 8C', household: 'Regular text column', members: 3, columnHeading: 'Regular text column', status: 'Active' },
  { id: 5, unit: 'Flat 12B', household: 'Regular text column', members: 3, columnHeading: 'Regular text column', status: 'Active' },
  { id: 6, unit: 'Flat 8C', household: 'Regular text column', members: 4, columnHeading: 'Regular text column', status: 'Active' },
  { id: 7, unit: 'Flat 8C', household: 'Regular text column', members: 3, columnHeading: 'Regular text column', status: 'Inactive' },
  { id: 8, unit: 'Flat 12B', household: 'Regular text column', members: 3, columnHeading: 'Regular text column', status: 'Active' },
  { id: 9, unit: 'Flat 8C', household: 'Regular text column', members: 3, columnHeading: 'Regular text column', status: 'Inactive' },
  { id: 10, unit: 'Flat 8C', household: 'Regular text column', members: 4, columnHeading: 'Regular text column', status: 'Active' },
];

export default function Households(){
    return(
        <>
        
        <div className= {styles.container}>
            <div className= {styles.top}>
                    <div className= {styles.titleDate}>
                        <h4 className= {styles.title}>Households</h4>
                        <p className={styles.subtitle}>
                        Here's what's happening at Jubilee Estate today 
                        </p>
                        <hr/>
                    </div>
            </div>
            <div className= {styles.statCards}>
                <DashBoardCard
                    icon={<FaHome size={18} />}
                    title="Households"
                    value={145}
                    subtitle="Active"
                    pendingValue="13"
                    pendingLabel="Inactive"
                    footerAction={
                       <button className='footingButton'>
                        Create New Household +
                        </button>}
                    />
                <DashBoardCard
                    icon={<FaHome size={18} />}
                    title="Households"
                    value={16}
                    subtitle="Pending Approval"
                    pendingValue=""
                    pendingLabel=" "
                    footerAction={
                       <button className='footingButton'>
                        Invite via Code
                        </button>}
                />
            </div>
            <Table
                        columns={columns}
                        data={data}
                        selectable
                        rowActions={(row) => <button><FaEllipsisV fontWeight={400} /></button>}
                        title='Approved Households'
                        sortTabs={['All', 'Active', 'Pending Approval', 'Suspended']}
                      />
        </div>
        
        </>
    )
}