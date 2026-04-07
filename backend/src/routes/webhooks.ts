import { Router, Request, Response, NextFunction } from 'express';
import redisClient from '../utils/redis';

const router = Router();

router.post('/square', async (req: Request, res: Response, next: NextFunction) => {
    try {
        // Validate Square Webhook signature (skipped for sandbox simplicity)
        const body = req.body;

        if (body?.type === 'catalog.version.updated') {
            console.log('Webhook received: catalog.version.updated. Flushing catalog caches...');
            
            // In a production app, we could parse the payload, but for now we'll flush all catalog keys
            if (redisClient.isOpen) {
                try {
                    const keys = await redisClient.keys('square:catalog:*');
                    if (keys.length > 0) {
                        await redisClient.del(keys);
                    }
                    console.log(`Flushed ${keys.length} catalog keys from cache.`);
                } catch(e) {
                   console.error('Error invalidating keys:', e);
                }
            }
        }

        res.status(200).json({ received: true });
    } catch (err) {
        next(err);
    }
});

export default router;
