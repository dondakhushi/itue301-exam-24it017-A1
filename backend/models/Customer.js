import mongoose from 'mongoose';

const customerSchema = new mongoose.Schema({}, { timestamps: true });

export default mongoose.model('Customer', customerSchema);
