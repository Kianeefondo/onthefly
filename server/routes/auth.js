import express from 'express'
import passport from 'passport'

const router = express.Router()

// Login success route
router.get('/login/success', (req, res) => {
  if (req.user) {
    return res.status(200).json({ success: true, user: req.user })
  }

  // If no user, respond with 401 so client knows not authenticated
  return res.status(401).json({ success: false, message: 'no user' })
})

// Login failed route
router.get('/login/failed', (req, res) => {
  res.status(401).json({ success: false, message: 'failure' })
})

// Logout route
router.get('/logout', (req, res, next) => {
  // passport logout takes a callback in newer versions
  req.logout((err) => {
    if (err) {
      return next(err)
    }

    // destroy session and clear cookie
    req.session.destroy((err) => {
      // ignore possible error from destroy, but log if needed
      res.clearCookie('connect.sid')
      return res.json({ status: 'logout', user: {} })
    })
  })
})

// GitHub auth route
router.get(
  '/github',
  passport.authenticate('github', { scope: ['read:user'] })
)

// GitHub callback route
router.get(
  '/github/callback',
  passport.authenticate('github', {
    successRedirect: '/',
    failureRedirect: '/auth/login/failed'
  })
)

export default router
