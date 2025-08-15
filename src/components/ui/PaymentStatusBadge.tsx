import React from 'react';
import { Quote } from '../../types';

interface PaymentStatusBadgeProps {
  status: Quote['paymentStatus'];
}

const PaymentStatusBadge: React.FC<PaymentStatusBadgeProps> = ({ status }) => {
  const getStatusConfig = (status: Quote['paymentStatus']) => {
    switch (status) {
      case 'unpaid':
        return {
          label: 'Non payé',
          className: 'bg-red-100 text-red-800 border-red-200'
        };
      case 'partial':
        return {
          label: 'Acompte versé',
          className: 'bg-yellow-100 text-yellow-800 border-yellow-200'
        };
      case 'paid':
        return {
          label: 'Soldé',
          className: 'bg-green-100 text-green-800 border-green-200'
        };
      default:
        return {
          label: status,
          className: 'bg-gray-100 text-gray-800 border-gray-200'
        };
    }
  };

  const config = getStatusConfig(status);

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${config.className}`}>
      {config.label}
    </span>
  );
};

export default PaymentStatusBadge;