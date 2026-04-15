// Example middleware

// Logging middleware
const logger = (req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.path}`);
  next();
};

// Authentication middleware (example)
const authenticateToken = (req, res, next) => {
  // TODO: Implement authentication logic
  const authHeader = req.headers['authorization'];
  // const token = authHeader && authHeader.split(' ')[1];
  // if (!token) return res.sendStatus(401);
  // Verify token...
  next();
};

// Error handling middleware
const errorHandler = (err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({
    error: err.message || 'Internal Server Error'
  });
};

module.exports = {
  logger,
  authenticateToken,
  errorHandler
};
