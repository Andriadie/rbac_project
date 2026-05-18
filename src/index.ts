import express from 'express';
import 'dotenv/config';
import userRoutes from './routers/userRoutes';
// Import rute placeholder agar tidak error saat inisialisasi
import { Router } from 'express';
import path from 'path';

const app = express();

// View engine setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json()); // Menambahkan parsing JSON untuk fungsionalitas API/Method penunjang
app.use(express.static('public'));

// Mock middleware untuk mensimulasikan user login session (ID 1 = Admin berdasarkan data seed)
app.use((req: any, res, next) => {
    req.user = { id: 1, role_id: 1 }; 
    next();
});
app.get('/', (req, res) => {
    res.redirect('/users');
});
// Routing
app.use('/users', userRoutes);
app.use('/roles', Router().get('/', (req, res) => res.send('Role Management Placeholder')));
app.use('/permissions', Router().get('/', (req, res) => res.send('Permission Management Placeholder')));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});