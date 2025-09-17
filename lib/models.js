// lib/models.js
import mongoose from 'mongoose';

const AddressSchema = new mongoose.Schema({
  street: String,
  city: String,
  state: String,
  zip: String,
}, { _id: false });

const UserSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: String, // Hashed
  aboutMe: String,
  address: AddressSchema,
  birthdate: Date,
  onboardingStep: { type: Number, default: 1 }, // Track wizard progress
});

const ConfigSchema = new mongoose.Schema({
  step2: { type: [String], default: ['aboutMe'] },
  step3: { type: [String], default: ['address', 'birthdate'] },
}, { collection: 'configs' });

export const User = mongoose.models.User || mongoose.model('User', UserSchema);
export const Config = mongoose.models.Config || mongoose.model('Config', ConfigSchema);
