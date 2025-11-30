import { format } from 'date-fns';

export const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-LK', {
        style: 'currency',
        currency: 'LKR',
        minimumFractionDigits: 2,
    }).format(amount);
};

export const formatDate = (date) => {
    if (!date) return '';
    return format(new Date(date), 'MMM dd, yyyy');
};

export const getStatusColor = (status) => {
    const colors = {
        ACTIVE: 'bg-green-100 text-green-800',
        ON_HOLD: 'bg-orange-100 text-orange-800',
        COMPLETED: 'bg-blue-100 text-blue-800',
        CANCELLED: 'bg-red-100 text-red-800',
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
};

export const calculateProgress = (actual, budget) => {
    if (!budget) return 0;
    return Math.round((actual / budget) * 100);
};