import React from 'react';
import { useForm } from 'react-hook-form';

interface SearchFormInputs {
  query: string;
}

const SearchForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<SearchFormInputs>();

  const onSubmit = (data: SearchFormInputs) => {
    console.log('Search query:', data.query);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className=\