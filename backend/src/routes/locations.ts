import { Router, Request, Response, NextFunction } from 'express';
import { getLocations } from '../services/locationService';

const router = Router();

router.get('/', async (req: Request, res: Response, next: NextFunction) => {
    try {
        const locations = await getLocations();
        res.json(locations);
    } catch (err) {
        next(err);
    }
});

export default router;
