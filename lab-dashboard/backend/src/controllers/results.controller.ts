import { Request, Response } from 'express';
import { ResultService } from '../services/results.service';

export class ResultsController {
    private resultService: ResultService;

    constructor() {
        this.resultService = new ResultService();
    }

    public async getAllResults(req: Request, res: Response): Promise<void> {
        try {
            const results = await this.resultService.fetchAllResults();
            res.status(200).json(results);
        } catch (error) {
            res.status(500).json({ message: 'Error fetching results', error });
        }
    }

    public async getResultById(req: Request, res: Response): Promise<void> {
        const { id } = req.params;
        try {
            const result = await this.resultService.fetchResultById(id);
            if (result) {
                res.status(200).json(result);
            } else {
                res.status(404).json({ message: 'Result not found' });
            }
        } catch (error) {
            res.status(500).json({ message: 'Error fetching result', error });
        }
    }

    public async createResult(req: Request, res: Response): Promise<void> {
        const newResult = req.body;
        try {
            const createdResult = await this.resultService.createResult(newResult);
            res.status(201).json(createdResult);
        } catch (error) {
            res.status(500).json({ message: 'Error creating result', error });
        }
    }

    public async updateResult(req: Request, res: Response): Promise<void> {
        const { id } = req.params;
        const updatedData = req.body;
        try {
            const updatedResult = await this.resultService.updateResult(id, updatedData);
            if (updatedResult) {
                res.status(200).json(updatedResult);
            } else {
                res.status(404).json({ message: 'Result not found' });
            }
        } catch (error) {
            res.status(500).json({ message: 'Error updating result', error });
        }
    }

    public async deleteResult(req: Request, res: Response): Promise<void> {
        const { id } = req.params;
        try {
            const deleted = await this.resultService.deleteResult(id);
            if (deleted) {
                res.status(204).send();
            } else {
                res.status(404).json({ message: 'Result not found' });
            }
        } catch (error) {
            res.status(500).json({ message: 'Error deleting result', error });
        }
    }
}