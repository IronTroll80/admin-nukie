'use client'

import { FaCalendar, FaChevronDown } from 'react-icons/fa6'
import styles from './visitorTraffic.module.css'
import { FaCalendarAlt } from 'react-icons/fa'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler
)

import { Line } from 'react-chartjs-2'

export default function VisitorTraffic(){

    const data = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
        {
        label: 'Visitors',
        data: [20, 60, 50, 58, 55, 19, 20],
        borderColor: '#003883',
        backgroundColor: 'transparent',
        tension: 0.4, 
        fill: true,
        },
    ],
    }

    const options = {
    responsive: true,
    plugins: {
        legend: {
        display: false,
        },
    },
    scales: {
        x: {
        grid: {
            display: false,
        },
        },
        y: {
        grid: {
            color: 'rgba(0,0,0,0.05)',
        },
        },
    },
    }

    return(
        <>
        
            <div className= {styles.container}>
                <div className= {styles.top}>
                    <h4>Visitor Traffic</h4>
                    <select>
                        <option><FaCalendarAlt/> Last 7 days <FaChevronDown/></option>
                        <option><FaCalendarAlt/> Last 14 days <FaChevronDown/></option>
                        <option><FaCalendarAlt/> Last Month <FaChevronDown/></option>
                        <option><FaCalendarAlt/> Last 6 Months <FaChevronDown/></option>
                    </select>
                </div>
                <div className= {styles.chart}>
                    <Line data={data} options={options} />
                </div>
                <div className= {styles.chartSummary}>
                    <h4>Total daily visitors up by 24%</h4>
                    <p>Showing total income for the last 7 days</p>
                </div>
            </div>
        
        </>
    )
}