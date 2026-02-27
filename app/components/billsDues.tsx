import { useState } from 'react';
import { FaEllipsisV } from 'react-icons/fa';
import styles from './billsDues.module.css';
import Table, { TableColumn } from './table';

type Payments = {
  id: number;
  date: string;
  billType: string;
  status: string;
  household: string;
  amount: string;
};

const columns: TableColumn<Payments>[] = [
  { key: 'household', header: 'Household', sortable: true },
  { key: 'billType', header: 'Bill Type', sortable: true },
  { key: 'date', header: 'Date', sortable: true },
  { key: 'amount', header: 'Amount', sortable: true },
  {
    key: 'status',
    header: 'Status',
    sortable: true,
    render: (value: string) => (
      <span style={{ color: value === 'Active' ? 'green' : 'red' }}>{value}</span>
    ),
  },
];

const data: Payments[] = [
  { id: 1, household: 'Taiwo Adebayo', billType: 'Regular text column', amount: 'N65,000', date: '23/06/2026', status: 'Active' },
  { id: 2, household: 'Chinedu Obi', billType: 'Regular text column', amount: 'N80,000', date: '23/06/2026', status: 'Inactive' },
  { id: 3, household: 'Taiwo Adebayo', billType: 'Regular text column', amount: 'N50,000', date: '23/06/2026', status: 'Active' },
  { id: 4, household: 'Chinedu Obi', billType: 'Regular text column', amount: 'N70,000', date: '23/06/2026', status: 'Inactive' },
];

const topCards = [
  { title: 'Total Expected', value: 'N 2,450,000', subtitle: 'This Month' },
  { title: 'Total Expected', value: 'N 2,450,000', subtitle: '+12% This Month' },
  { title: 'Outstanding', value: 'N 574,000', subtitle: '3 Households' },
  { title: 'Collection Rate', value: '75%', subtitle: '' },
];

const bills = [
  { title: 'Security Levy', subtitle: 'All Households • ₦50,000 per Household', paid: '₦1,600,000', total: '₦2,000,000', due: 'Due in 15 days', completed: '32/40', percent: 80 },
  { title: 'Water Levy', subtitle: 'All Households • ₦20,000 per Household', paid: '₦900,000', total: '₦1,200,000', due: 'Due in 10 days', completed: '18/24', percent: 75 },
];

const recentPayments = [
  { name: 'Ibrahim Adetola', amount: '₦40,000', flat: '12B', bill: 'Security Levy', time: '2:45pm' },
  { name: 'Taiwo Adebayo', amount: '₦50,000', flat: '14A', bill: 'Water Levy', time: '3:15pm' },
  { name: 'Chinedu Obi', amount: '₦30,000', flat: '11C', bill: 'Security Levy', time: '4:05pm' },
];

const unpaidGroups = [
  { name: 'Taiwo Adebayo', flat: '12B', amount: 'N65,000', bill: 'LAWMA Bill, Household management', lastReminder: 'Jan 15, 2026', overdue: '15 Days Overdue' },
  { name: 'Chinedu Obi', flat: '14A', amount: 'N80,000', bill: 'Water Bill, Household management', lastReminder: 'Jan 15, 2026', overdue: '20 Days Overdue' },
  { name: 'Ibrahim Adetola', flat: '11C', amount: 'N50,000', bill: 'Security Levy, Household management', lastReminder: 'Jan 15, 2026', overdue: '10 Days Overdue' },
  { name: 'Chinedu Obi', flat: '14A', amount: 'N80,000', bill: 'Water Bill, Household management', lastReminder: 'Jan 15, 2026', overdue: '20 Days Overdue' },
  { name: 'Ibrahim Adetola', flat: '11C', amount: 'N50,000', bill: 'Security Levy, Household management', lastReminder: 'Jan 15, 2026', overdue: '10 Days Overdue' },
  { name: 'Ibrahim Adetola', flat: '11C', amount: 'N50,000', bill: 'Security Levy, Household management', lastReminder: 'Jan 15, 2026', overdue: '10 Days Overdue' },
];

export default function BillsDues() {
  const [activeView, setActiveView] = useState<'overview' | 'outstanding' | 'history'>('overview');

  return (
    <div className={styles.container}>
      {/* Top Section */}
      <div className={styles.top}>
        <div className={styles.titleDate}>
          <h4 className={styles.title}>Bills & Dues</h4>
        </div>
      </div>
      <hr />

      {/* Cards */}
      <div className={styles.topCards}>
        {topCards.map((card, i) => (
          <div className={styles.card} key={i}>
            <h5>{card.title}</h5>
            <h4>{card.value}</h4>
            <p>{card.subtitle}</p>
          </div>
        ))}
      </div>

      <button className={styles.createBill}>Create New Bill +</button>

      {/* Tabs */}
      <div className={styles.view}>
        <p
          className={activeView === 'overview' ? styles.activeView : ''}
          onClick={() => setActiveView('overview')}
        >
          Overview
        </p>
        <p
          className={activeView === 'outstanding' ? styles.activeView : ''}
          onClick={() => setActiveView('outstanding')}
        >
          Outstanding
        </p>
        <p
          className={activeView === 'history' ? styles.activeView : ''}
          onClick={() => setActiveView('history')}
        >
          Payment History
        </p>
      </div>

      {/* Content */}
      {activeView === 'overview' && (
        <div className={styles.overview}>
          <div className={styles.overviewLeft}>
            {bills.map((bill, i) => (
              <div className={styles.bills} key={i}>
                <div className={styles.billsTop}>
                  <div>
                    <h4 className={styles.billTitle}>{bill.title}</h4>
                    <p className={styles.billSubtitle}>{bill.subtitle}</p>
                  </div>
                  <div>
                    <h4 className={styles.billPaid}>{bill.paid}</h4>
                    <p className={styles.billLeft}>of {bill.total}</p>
                  </div>
                </div>
                <div className={styles.billsMiddle}>
                  <p className={styles.status}>{bill.due}</p>
                  <p className={styles.complete}>{bill.completed} paid</p>
                </div>
                <div className={styles.progressBar}>
                  <div className={styles.bar}>
                    <div className={styles.progress} style={{ width: `${bill.percent}%` }}></div>
                  </div>
                  <div className={styles.progressPercentage}>{bill.percent}% completed</div>
                  <button className={styles.viewDetails}>View Details</button>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.overviewRight}>
            <div className={styles.recentPayments}>
              <h3>Recent Payments</h3>
              {recentPayments.map((payment, i) => (
                <div className={styles.payment} key={i}>
                  <div className={styles.topRow}>
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M16.5 8.625V4.58548C16.5 3.99225 16.5 3.69563 16.3544 3.38975C16.2714 3.21529 16.0823 2.97798 15.9308 2.85809C15.6651 2.64789 15.4434 2.59711 15 2.49555C14.3102 2.33756 13.5494 2.25 12.75 2.25C11.3122 2.25 9.9994 2.53323 9 3C8.0006 3.46677 6.6878 3.75 5.25 3.75C4.45056 3.75 3.68977 3.66244 3 3.50445C2.28002 3.33955 1.5 3.84686 1.5 4.58548V12.6645C1.5 13.2578 1.5 13.5544 1.64559 13.8603C1.72862 14.0347 1.91772 14.272 2.06924 14.3919C2.3349 14.6021 2.5566 14.6529 3 14.7545C3.68977 14.9124 4.45056 15 5.25 15C6.35163 15 7.37987 14.8337 8.25 14.546" stroke="black" strokeWidth="1.5" strokeLinecap="round"/>
                    <path opacity="0.4" d="M10.5 14.25C10.5 14.25 11.25 14.25 12 15.75C12 15.75 14.3824 12 16.5 11.25" stroke="black" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M10.875 8.625C10.875 9.66053 10.0355 10.5 9 10.5C7.96447 10.5 7.125 9.66053 7.125 8.625C7.125 7.58947 7.96447 6.75 9 6.75C10.0355 6.75 10.875 7.58947 10.875 8.625Z" stroke="black" strokeWidth="1.5"/>
                    <path d="M4.125 9.375L4.125 9.38174" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M13.875 7.86914L13.875 7.87588" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>

                    <h4>{payment.name}</h4>
                    <p>{payment.amount}</p>
                  </div>
                  <p>Flat {payment.flat}</p>
                  <div className={styles.bottomRow}>
                    <p>{payment.bill}</p>
                    <p>{payment.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeView === 'outstanding' && (
        <div className={styles.outstanding}>
          <br />
          <button className={styles.sendReminder}>Send Reminder To All</button>
          <div className={styles.unpaidGroup}>
            {unpaidGroups.map((unpaid, i) => (
              <div className={styles.unpaid} key={i}>
                <div className={styles.tag}>{unpaid.overdue}</div>
                <p><span>Name: </span> {unpaid.name}</p>
                <p><span>Flat: </span> {unpaid.flat}</p>
                <p><span>Amount Overdue: </span> {unpaid.amount}</p>
                <p><span>Due Bill: </span> {unpaid.bill}</p>
                <p><span>Last Reminder: </span> {unpaid.lastReminder}</p>
                <div className={styles.unpaidButtons}>
                  <button className={styles.markPaid}>Mark as Paid</button>
                  <button className={styles.sendReminder}>Send a Reminder</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeView === 'history' && (
        <div className={styles.payHistory}>
          <Table
            columns={columns}
            data={data}
            selectable
            rowActions={(row) => <button><FaEllipsisV fontWeight={400} /></button>}
            title='Payment History'
            sortTabs={[]}
          />
        </div>
      )}
    </div>
  );
}