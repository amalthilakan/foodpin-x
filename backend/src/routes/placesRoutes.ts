import express from 'express';
import { searchPlaces } from '../controllers/placesController';
import { protect } from '../middleware/authMiddleware';

const router = express.Router();

// Logged-in users only, so the public URL can't be used to flood the map search provider
router.route('/search').get(protect, searchPlaces);

export default router;
