const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 5501;

// Temporary storage for room reservations
let reservations = {
    "102": [],
    "103": [],
    "104": [],
    "105": [],
    "106": []
};

// Serve the main pages
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/faq.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'faq.html'));
});

app.get('/amenities.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'amenities.html'));
});

app.get('/reservations.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'reservations.html'));
});

// room reservation
app.post('/reserve', (req, res) => {
    const { name, email, date, time, endTime, rooms } = req.body;

    // Check if no rooms were selected
    if (!rooms || rooms.length === 0) {
        return res.status(400).send(`
            <h1>Error</h1>
            <p>No rooms were selected. Please select at least one room.</p>
            <a href="/reservations.html">Back to Reservations</a>
        `);
    }

