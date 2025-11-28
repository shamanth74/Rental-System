import express from 'express';
import { body } from 'express-validator';
import multer from 'multer';
import path from 'path';
import {
  getProperties,
  getPropertyById,
  createProperty,
  updateProperty,
  deleteProperty,
  getMyProperties,
} from '../controllers/propertyController.js';
import { protect } from '../middleware/authMiddleware.js';
import { authorize } from '../middleware/roleMiddleware.js';

const router = express.Router();

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(
      null,
      `${file.fieldname}-${Date.now()}${path.extname(file.originalname)}`
    );
  },
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (req, file, cb) => {
    const filetypes = /jpeg|jpg|png|gif/;
    const extname = filetypes.test(
      path.extname(file.originalname).toLowerCase()
    );
    const mimetype = filetypes.test(file.mimetype);

    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Only image files are allowed!'));
    }
  },
});

// Middleware to parse FormData fields before validation
const parseFormData = (req, res, next) => {
  // Parse address if it's a JSON string
  if (req.body.address && typeof req.body.address === 'string') {
    try {
      req.body.address = JSON.parse(req.body.address);
    } catch (e) {
      return res.status(400).json({ message: 'Invalid address format' });
    }
  }
  
  // Convert available to boolean if it's a string
  if (req.body.available !== undefined) {
    if (typeof req.body.available === 'string') {
      req.body.available = req.body.available === 'true' || req.body.available === '1';
    }
  }
  
  next();
};

// Validation rules
const propertyValidation = [
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('description').trim().notEmpty().withMessage('Description is required'),
  body('address.street').trim().notEmpty().withMessage('Street is required'),
  body('address.city').trim().notEmpty().withMessage('City is required'),
  body('address.state').trim().notEmpty().withMessage('State is required'),
  body('address.zipCode').trim().notEmpty().withMessage('Zip code is required'),
  body('price')
    .toFloat()
    .isFloat({ min: 0 })
    .withMessage('Price must be a positive number'),
  body('propertyType')
    .isIn(['apartment', 'house', 'condo', 'studio', 'other'])
    .withMessage('Invalid property type'),
  body('bedrooms')
    .toInt()
    .isInt({ min: 0 })
    .withMessage('Bedrooms must be a non-negative integer'),
  body('bathrooms')
    .toFloat()
    .isFloat({ min: 0 })
    .withMessage('Bathrooms must be a non-negative number'),
  body('area')
    .toFloat()
    .isFloat({ min: 0 })
    .withMessage('Area must be a positive number'),
];

router.get('/', getProperties);
router.get('/:id', getPropertyById);
router.get('/seller/my-properties', protect, authorize('seller'), getMyProperties);
router.post(
  '/',
  protect,
  authorize('seller'),
  upload.array('images', 10),
  parseFormData,
  propertyValidation,
  createProperty
);
router.put(
  '/:id',
  protect,
  authorize('seller'),
  upload.array('images', 10),
  parseFormData,
  propertyValidation,
  updateProperty
);
router.delete('/:id', protect, authorize('seller'), deleteProperty);

export default router;

