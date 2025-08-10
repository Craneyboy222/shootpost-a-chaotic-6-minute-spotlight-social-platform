import React from 'react';
import { useForm } from 'react-hook-form';

interface OrderFormInputs {
  customerName: string;
  address: string;
  orderDate: string;
}

const OrderForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<OrderFormInputs>();

  const onSubmit = async (data: OrderFormInputs) => {
    try {
      // Simulate API call
      await new Promise(res => setTimeout(res, 1000));
      console.log('Order placed:', data);
    } catch (error) {
      console.error('Order placement failed:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className=\