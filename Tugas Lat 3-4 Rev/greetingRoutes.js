// routes/index.js
const express = require('express');
const router = express.Router();

console.log('Routes loaded successfully');

// Basic home route
router.get('/', (req, res) => {
    res.json({
        message: 'WAD03_Web Wizard API Server is running!',
        version: '1.0.0',
        status: 'OK',
        team: 'Web Wizard Squad'
    });
});

// Greeting route
router.get('/greeting', (req, res) => {
    try {
        // Bisa ambil nama dari query parameter atau default
        const name = req.query.name || 'Pengunjung';
        
        // Response greeting
        res.json({
            success: true,
            message: `Halo ${name}, Halo Selamat Datang Di Aplikasi Web Wizard!`,
            timestamp: new Date().toISOString(),
            data: {
                greeting: "Welcome In To Web Wizard",
                user: name,
                status: "active"
            }
        });
        
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Terjadi kesalahan pada server",
            error: error.message
        });
    }
});

// Alternative greeting dengan parameter
router.get('/greeting/:name', (req, res) => {
    try {
        const name = req.params.name;
        
        res.json({
            success: true,
            message: `Halo ${name}, Halo Welcome To aplikasi Web Wizard!`,
            timestamp: new Date().toISOString(),
            data: {
                greeting: "Ini Aplikasi Web Wizard. Sini Liat Bang!",
                user: name,
                status: "active"
            }
        });
        
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Terjadi kesalahan pada server",
            error: error.message
        });
    }
});

// POST method untuk greeting dengan data dari body
router.post('/greeting', (req, res) => {
    try {
        const { name, message } = req.body;
        
        if (!name) {
            return res.status(400).json({
                success: false,
                message: "Isi Dulu Namanya"
            });
        }
        
        res.json({
            success: true,
            message: `Halo ${name}! ${message || 'Terima kasih sudah berkunjung!'}`,
            timestamp: new Date().toISOString(),
            data: {
                greeting: "Pesan berhasil diterima",
                user: name,
                userMessage: message,
                status: "Lagi Diproses"
            }
        });
        
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Terjadi kesalahan pada server",
            error: error.message
        });
    }
});

module.exports = router;