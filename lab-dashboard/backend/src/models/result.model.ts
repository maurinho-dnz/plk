import { Schema, model, Document } from 'mongoose';

interface IResult extends Document {
    testName: string;
    patientId: string;
    resultValue: string;
    resultDate: Date;
    notes?: string;
}

const resultSchema = new Schema<IResult>({
    testName: { type: String, required: true },
    patientId: { type: String, required: true },
    resultValue: { type: String, required: true },
    resultDate: { type: Date, required: true },
    notes: { type: String, optional: true }
});

const Result = model<IResult>('Result', resultSchema);

export default Result;