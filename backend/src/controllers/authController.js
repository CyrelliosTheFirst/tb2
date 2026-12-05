import jwt from 'jsonwebtoken';
import Auth from '../models/Auth.js';

const sendTokenCookie = (res, userId) => {
  const token = jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: '7d' });

  res.cookie('jwt', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production', // true in HTTPS
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
  });
};

export const me = async (req, res) => {
  try {
    console.log("hits me")
    const { email, password } = req.body;
    console.log(email, password)
    const exists = await Auth.findOne({ email });
    if (exists) return res.status(400).json({ message: 'User already logged in' });

    const auth = await Auth.create({ email, password });
    sendTokenCookie(res, auth._id);

    res.status(201).json({ _id: auth._id, email: auth.email });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const register = async (req, res) => {
  try {
    console.log("hits register")
    const { email, password } = req.body;
    console.log(email, password)
    const exists = await Auth.findOne({ email });
    console.log("exists", exists)
    if (exists === null) return res.status(400).json({ message: 'User already exists' });
    console.log("exists after", exists)
    const auth = await Auth.create({ email, password });
    console.log("auth", auth)
    // sendTokenCookie(res, auth._id);

    res.status(201).json({ _id: auth._id, email: auth.email });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const login = async (req, res) => {
  try {
    console.log("hits login")
    const { email, password } = req.body;
    const auth = await Auth.findOne({ email });

    if (auth && (await auth.matchPassword(password))) {
      sendTokenCookie(res, auth._id);
      res.json({ _id: auth._id, email: auth.email });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const logout = (req, res) => {
  res.cookie('jwt', '', { httpOnly: true, expires: new Date(0) });
  res.json({ message: 'Logged out' });
};