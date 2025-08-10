export const sendSuccess = (res, data, message = 'Success') => {
  return res.status(200).json({ message, data });
};

export const sendError = (res, error, statusCode = 500) => {
  return res.status(statusCode).json({ message: error.message || 'An error occurred' });
};