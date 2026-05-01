const express = require('express');
const axios = require('axios');
const cookieParser = require('cookie-parser');
const path = require('path');

const app = express();

// ⚠️ REPLACE WITH YOUR LIVE BACKEND URL
const BACKEND_URL = 'https://backend-stage-3-hng-production.up.railway.app'; 

app.use(cookieParser());
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({ extended: true }));

// 1. Home / Login Page
app.get('/', (req, res) => {
    if (req.cookies.access_token) return res.redirect('/dashboard');
    res.send(`
        <body style="font-family: sans-serif; display: flex; justify-content: center; align-items: center; height: 100vh; background: #f3f4f6;">
            <div style="background: white; padding: 40px; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); text-align: center;">
                <h2>Insighta Labs+ Web Portal</h2>
                <p>To access the portal, you must manually provide your tokens for this session.</p>
                <form action="/login" method="POST" style="display: flex; flex-direction: column; gap: 10px; margin-top: 20px;">
                    <input type="text" name="access_token" placeholder="Paste access_token here" required style="padding: 10px;" />
                    <button type="submit" style="padding: 10px; background: #2563eb; color: white; border: none; border-radius: 4px; cursor: pointer;">Secure Login</button>
                </form>
            </div>
        </body>
    `);
});

// 2. Handle Login & Set HTTP-Only Cookies (TRD Requirement!)
app.post('/login', (req, res) => {
    const { access_token } = req.body;
    // Set the cookie as HTTP-Only to prevent XSS attacks
    res.cookie('access_token', access_token, { httpOnly: true, secure: true, maxAge: 180000 }); // 3 mins
    res.redirect('/dashboard');
});

// 3. The Dashboard (Protected Route)
app.get('/dashboard', async (req, res) => {
    const token = req.cookies.access_token;
    if (!token) return res.redirect('/');

    try {
        // Fetch data from the main backend using the HTTP-only cookie token
        const response = await axios.get(`${BACKEND_URL}/api/profiles`, {
            headers: { 'Authorization': `Bearer ${token}`, 'X-API-Version': '1' }
        });
        res.render('dashboard', { profiles: response.data.data });
    } catch (error) {
        // If token expired, clear cookie and kick them out
        res.clearCookie('access_token');
        res.send('<h2>Session expired or invalid token. <a href="/">Login again</a></h2>');
    }
});

// 4. Logout Route
app.get('/logout', (req, res) => {
    res.clearCookie('access_token');
    res.redirect('/');
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Web Portal running on port ${PORT}`));