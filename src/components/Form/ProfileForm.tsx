import React from 'react';
import { useForm } from 'react-hook-form';

interface ProfileFormInputs {
  username: string;
  bio: string;
  profileDecoration: string;
}

const ProfileForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ProfileFormInputs>();

  const onSubmit = async (data: ProfileFormInputs) => {
    try {
      // Simulate API call
      await new Promise(res => setTimeout(res, 1000));
      console.log('Profile updated:', data);
    } catch (error) {
      console.error('Profile update failed:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className=\