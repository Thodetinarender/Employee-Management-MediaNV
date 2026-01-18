const errorHandler = (error, req, res, next) => {
  console.error('Error:', error.message);

  const statusCode = error.statusCode || 500;
  const message = error.message || 'Internal Server Error';

  res.status(statusCode).json({
    success: false,
    message: message,
    error: process.env.NODE_ENV === 'development' ? error : {}
  });
};

module.exports = errorHandler;
