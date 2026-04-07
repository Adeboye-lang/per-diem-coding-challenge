import { Router, Request, Response, NextFunction } from 'express';
import { getCatalogForLocation, getCategoriesForLocation } from '../services/catalogService';

const router = Router();

router.get('/', async (req: Request, res: Response, next: NextFunction) => {
    try {
        const locationId = req.query.location_id as string;
        if (!locationId) {
            return res.status(400).json({ message: 'location_id query parameter is required' });
        }
        
        const catalogData = await getCatalogForLocation(locationId);
        res.json(catalogData);
    } catch (err) {
        next(err);
    }
});

router.get('/categories', async (req: Request, res: Response, next: NextFunction) => {
    try {
        const locationId = req.query.location_id as string;
        if (!locationId) {
            return res.status(400).json({ message: 'location_id query parameter is required' });
        }
        
        const categories = await getCategoriesForLocation(locationId);
        res.json(categories);
    } catch (err) {
        next(err);
    }
});

export default router;
