import React from 'react';
import { useForm } from 'react-hook-form';

interface RegisterFormInputs {
  username: string;
  email: string;
  password: string;
}

const RegisterForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<RegisterFormInputs>();

  const onSubmit = async (data: RegisterFormInputs) => {
    try {
      // Simulate API call
      await new Promise(res => setTimeout(res, 1000));
      console.log('User registered:', data);
    } catch (error) {
      console.error('Registration failed:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className=\