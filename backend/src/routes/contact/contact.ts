import type { Request, Response } from 'express';
import express from 'express';
import { validFields } from '@/utils/fields';

const router = express.Router();

router.get("/contact", (req: Request, res: Response)=> {
    res.status(200).json({ message: 'Contact route is working' });
});

router.post('/contact', (req: Request, res: Response) => {
    const { name, email, message } = req.body;
    if (!validFields([name, email, message])) {
        return res.status(400).json({ error: 'All fields are required' });
    }
    res.status(200).json({ message: 'Contact form submitted successfully' });
});

const RouterContact = router as express.Router;
export default RouterContact;
