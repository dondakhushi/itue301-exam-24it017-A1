import mongoose from 'mongoose';

const hubSchema = new mongoose.Schema({}, { timestamps: true });

export default mongoose.model('Hub', hubSchema);
