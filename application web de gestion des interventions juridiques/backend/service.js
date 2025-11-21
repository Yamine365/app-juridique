const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const authRoutes = require('./src/routes/auth');
const authMiddleware = require('./src/middlewares/authMiddleware');

app.use('/api/auth', authRoutes);

// Route test protégée par JWT
app.get('/api/protected', authMiddleware, (req, res) => {
    res.json({ message: `Bonjour ${req.user.nom}, tu as accès à cette route !` });
});

app.get('/', (req, res) => {
    res.send('Backend fonctionne !');
});

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
    console.log(`Serveur lancé sur le port ${PORT}`);
});
const communeRoute = require('./src/routes/communeRoute');
const themeRoute = require('./src/routes/themeRoute');
const interventionRoute = require('./src/routes/interventionRoute');
const userRoutes = require('./src/routes/userRoutes');
const dashboardRoutes = require('./src/routes/dashboardRoutes');
const pieceJointeRoutes = require('./src/routes/pieceJointeRoutes');



app.use('/api/pieces-jointe', pieceJointeRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/communes', communeRoute);
app.use('/api/themes', themeRoute);
app.use('/api/intervention', interventionRoute);
app.use('/api/users', userRoutes);
app.use('/uploads', express.static('uploads'));


app.use(cors({
  origin: "http://localhost:3000" 
}));



