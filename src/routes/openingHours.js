import { Router } from 'express';

/**
 * Opening-hours router — activation-B parallel (café: openingHoursRoutes at /opening-hours).
 * Mounted at `/api/v1/opening-hours` in app.js → `router.get('/')` becomes that full path.
 */
const router = Router();

router.get('/', (req, res) => {
    res.status(200).json({
        weekday: '07:00 - 17:00',
        saturday: '08:00 - 15:00',
        sunday: 'Closed',
    });
});

export { router as openingHoursRouter };
