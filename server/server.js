import express from 'express'
import cors from 'cors'
import tripRoutes from './routes/trips.js'
import authRoutes from './routes/auth.js'
import userTripRoutes from './routes/users-trips.js'
import passport from 'passport'
import session from 'express-session'
import { GitHub } from './config/auth.js'

// create express app
const app = express()

// session middleware - signs the session ID cookie
app.use(session({
  secret: 'codepath',
  resave: false,
  saveUninitialized: false,
  cookie: { secure: process.env.NODE_ENV === 'production' }
}))

app.use(express.json())
app.use(cors({
    origin: 'http://localhost:5173',
    methods: 'GET,POST,PUT,DELETE,PATCH',
    credentials: true
}))

app.use(passport.initialize())
passport.use(GitHub)

// Passport session setup: serialize and deserialize user into the session.
// We store the whole user object returned by the GitHub strategy.
passport.serializeUser((user, done) => {
  done(null, user)
})

passport.deserializeUser((user, done) => {
  done(null, user)
})

app.use(passport.session())

app.get('/', (req, res) => {
    res.status(200).send('<h1 style="text-align: center; margin-top: 50px;">✈️ On the Fly API</h1>')
})

app.use('/api/trips', tripRoutes)
app.use('/auth', authRoutes)
app.use('/users-trips', userTripRoutes)

const PORT = process.env.PORT || 3001

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
})