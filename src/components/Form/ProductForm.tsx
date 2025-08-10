import React from 'react';
import { useForm } from 'react-hook-form';

interface ProductFormInputs {
  productName: string;
  description: string;
  price: number;
}

const ProductForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ProductFormInputs>();

  const onSubmit = async (data: ProductFormInputs) => {
    try {
      // Simulate API call
      await new Promise(res => setTimeout(res, 1000));
      console.log('Product created:', data);
    } catch (error) {
      console.error('Product creation failed:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className=\