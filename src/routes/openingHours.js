import { Router } from 'express';

/**
 * Activation-style extraction: opening-hours in its own route file
 * (café parallel: openingHoursRoutes mounted at /opening-hours).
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
