import express from 'express';
import { Request, Response, NextFunction } from 'express';
import{ExpressUserRouter}from '@infrastructure/ExpressUserRouter';

const app = express();

app.use(express.json());

app.use(ExpressUserRouter);

app.use(
    (
        err: unknown,
        req: Request,
        res: Response,
        next: NextFunction
    ) => {
        if (err instanceof Error) {
            console.error(err.stack);
            res.status(500).send(err.message);
        }
        console.error(err);
        res.status(500).send('Algo salio mal')
    }
);

app.listen(3000, () => {
    console.log('sevidor de **** funcionando en puerto: http://localhost:3000');
});

