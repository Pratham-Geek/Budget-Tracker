import React from 'react';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

const BudgetChart = ({ totals, balance }) => {
    const data = {
        labels: ['Income Remainder', 'Expenses', 'Savings'],
        datasets: [{
            data: [Math.max(0, balance), totals.expenses, totals.savings],
            backgroundColor: ['#3b82f6', '#facc15', '#60a5fa'],
            borderWidth: 0,
            hoverOffset: 15,
            borderRadius: 5
        }]
    };

    const options = {
        plugins: {
            legend: { display: false },
            tooltip: {
                backgroundColor: 'rgba(15, 23, 42, 0.9)',
                titleFont: { family: 'Outfit', size: 14 },
                bodyFont: { family: 'Outfit', size: 12 },
                padding: 12,
                cornerRadius: 10,
                displayColors: true
            }
        },
        cutout: '75%',
        responsive: true,
        maintainAspectRatio: false
    };

    return <Doughnut data={data} options={options} />;
};

export default BudgetChart;
