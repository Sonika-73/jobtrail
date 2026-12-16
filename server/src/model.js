import mongoose from 'mongoose';

export const STATUSES = ['Wishlist', 'Applied', 'Interview', 'Offer', 'Rejected'];

const schema = new mongoose.Schema(
  {
    company: { type: String, required: true, trim: true, maxlength: 100 },
    role: { type: String, required: true, trim: true, maxlength: 100 },
    status: { type: String, enum: STATUSES, default: 'Wishlist' },
    link: { type: String, trim: true, maxlength: 500, default: '' },
    notes: { type: String, maxlength: 2000, default: '' },
    history: [{ _id: false, status: String, at: { type: Date, default: Date.now } }],
  },
  { timestamps: true }
);

export default mongoose.model('Application', schema);
