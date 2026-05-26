import { Router } from 'express';
import {
  listDiseases,
  getDisease,
  getAllSymptoms,
  searchBySymptoms,
  getCategories,
} from '../controllers/diseaseController.js';

const router = Router();

router.get('/', listDiseases);
router.get('/categories', getCategories);
router.get('/symptoms', getAllSymptoms);
router.get('/search/symptoms', searchBySymptoms);
router.get('/:id', getDisease);

export default router;
