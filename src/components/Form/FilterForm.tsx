import React from 'react';
import { useForm } from 'react-hook-form';

interface FilterFormInputs {
  category: string;
  dateRange: string;
}

const FilterForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<FilterFormInputs>();

  const onSubmit = (data: FilterFormInputs) => {
    console.log('Filter criteria:', data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className=\