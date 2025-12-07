const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const { User, ProviderProfile, Service } = require('./models');

const app = express();
app.use(cors());
app.use(express.json());

// Mock Database Connection (or real if ENV provided, otherwise mock interactions)
// For prototype, we will connect to a local mongo or just warn.
// mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/legalhub');

// -- API ROUTES --

// Auth: Register
app.post('/api/auth/register', async (req, res) => {
    // Mock logic
    const { name, email, password, role, ...profileData } = req.body;
    // In a real app, hash password etc.

    // Return mock success
    console.log('Registering:', email, role);
    res.status(201).json({ message: 'User registered successfully', user: { name, email, role } });
});

// Auth: Login
app.post('/api/auth/login', async (req, res) => {
    const { email, password } = req.body;
    // Mock check
    if (email === 'client@test.com' && password === 'password') {
        return res.json({ token: 'mock-token-client', user: { name: 'Test Client', role: 'client' } });
    }
    if (email === 'provider@test.com' && password === 'password') {
        return res.json({ token: 'mock-token-provider', user: { name: 'Advocate Smith', role: 'provider' } });
    }
    res.status(401).json({ message: 'Invalid credentials' });
});

// Providers: List
app.get('/api/providers', (req, res) => {
    // Mock Data
    const providers = [
        { id: 1, name: 'Advocate Priya Sharma', specialization: 'Divorce Lawyer', location: 'Mumbai', rating: 4.8, hourlyRate: 1500, badges: ['Top Rated', 'Quick Responder'] },
        { id: 2, name: 'Advocate Rahul Verma', specialization: 'Criminal Lawyer', location: 'Delhi', rating: 4.5, hourlyRate: 2000, badges: ['Verified'] },
        { id: 3, name: 'Notary Anita Desai', specialization: 'Notary', location: 'Bangalore', rating: 4.9, hourlyRate: 500, badges: ['Pro Bono Hero'] },
    ];
    res.json(providers);
});

// Recommendation API (Stub)
app.post('/api/recommendations', (req, res) => {
    const { caseType } = req.body;
    // Simple heuristic
    const suggestions = [
        { id: 1, name: 'Advocate Priya Sharma', matchScore: '98%', reason: 'Specializes in ' + caseType },
        { id: 2, name: 'Advocate Rahul Verma', matchScore: '85%', reason: 'Highly rated in your area' }
    ];
    res.json(suggestions);
});

// Serve frontend static files
const path = require('path');
app.use(express.static(path.join(__dirname, '../frontend/out')));

// Handle Next.js routing (catch-all)
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/out', 'index.html'));
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend server running on port ${PORT}`));
