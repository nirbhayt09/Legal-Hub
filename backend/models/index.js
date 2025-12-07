const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['client', 'provider'], required: true },
});

const providerProfileSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    specialization: { type: String, required: true },
    location: { type: String, required: true },
    hourlyRate: { type: Number, required: true },
    rating: { type: Number, default: 0 },
    badges: [{ type: String }],
    verified: { type: Boolean, default: false },
});

const serviceSchema = new mongoose.Schema({
    providerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
});

const User = mongoose.model('User', userSchema);
const ProviderProfile = mongoose.model('ProviderProfile', providerProfileSchema);
const Service = mongoose.model('Service', serviceSchema);

module.exports = { User, ProviderProfile, Service };
