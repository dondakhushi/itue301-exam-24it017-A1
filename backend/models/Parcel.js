import mongoose from 'mongoose';

const parcelSchema = new mongoose.Schema({}, { timestamps: true });

export default mongoose.model('Parcel', parcelSchema);
