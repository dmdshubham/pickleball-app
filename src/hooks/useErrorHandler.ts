import { useState } from 'react';

const useErrorHandler = () => {
  const [error, setError] = useState<string | null>(null);
  const handleError = (error: string) => {
    setError(error);
    // Optionally, log the error or trigger analytics
  };
  return { error, handleError };
};

export default useErrorHandler;
