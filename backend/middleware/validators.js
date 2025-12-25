const { body, validationResult } = require('express-validator');

// Validation middleware
const validateRequest = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Auth validators
const validateRegister = [
  body('email').isEmail().withMessage('Invalid email'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('name').notEmpty().withMessage('Name is required'),
  body('phone').notEmpty().withMessage('Phone is required'),
  body('userType').isIn(['user', 'doctor', 'nurse', 'ambulance', 'volunteer']).withMessage('Invalid user type'),
  validateRequest
];

const validateLogin = [
  body('email').notEmpty().withMessage('Email or phone is required'),
  body('password').notEmpty().withMessage('Password is required'),
  validateRequest
];

// Location validators
const validateLocation = [
  body('latitude').isFloat().withMessage('Invalid latitude'),
  body('longitude').isFloat().withMessage('Invalid longitude'),
  validateRequest
];

// Appointment validators
const validateAppointment = [
  body('professionalId').notEmpty().withMessage('Professional ID is required'),
  body('appointmentDate').isISO8601().withMessage('Invalid appointment date'),
  validateRequest
];

module.exports = {
  validateRegister,
  validateLogin,
  validateLocation,
  validateAppointment,
  validateRequest
};
