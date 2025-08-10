import { useState } from 'react';

export const useValidation = <T>(validate: (values: T) => Partial<T>) => {
  const [errors, setErrors] = useState<Partial<T>>({});

  const validateValues = (values: T) => {
    const validationErrors = validate(values);
    setErrors(validationErrors);
    return Object.keys(validationErrors).length === 0;
  };

  return { errors, validateValues };
};