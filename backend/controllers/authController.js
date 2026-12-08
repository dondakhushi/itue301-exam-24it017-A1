import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import Customer from '../models/Customer.js';

function publicCustomer(customer) {
  return {
    id: customer.id,
    name: customer.name,
    email: customer.email,
    role: customer.role,
  };
}

function getJwtSecret() {
  if (!process.env.JWT_SECRET) {
    const error = new Error('JWT_SECRET is not configured.');
    error.status = 500;
    throw error;
  }

  return process.env.JWT_SECRET;
}

export async function register(req, res) {
  const { name, email, password } = req.body ?? {};

  if (
    typeof name !== 'string' ||
    name.trim() === '' ||
    typeof email !== 'string' ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
    typeof password !== 'string' ||
    password.length === 0
  ) {
    return res.status(400).json({
      success: false,
      error: { message: 'A name, valid email, and password are required.' },
    });
  }

  const normalizedEmail = email.trim().toLowerCase();
  const existingCustomer = await Customer.findOne({ email: normalizedEmail });

  if (existingCustomer) {
    return res.status(409).json({
      success: false,
      error: { message: 'An account with this email already exists.' },
    });
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const customer = await Customer.create({
    name: name.trim(),
    email: normalizedEmail,
    password: passwordHash,
    role: 'customer',
  });

  return res.status(201).json({
    success: true,
    data: { customer: publicCustomer(customer) },
  });
}

export async function login(req, res) {
  const { email, password } = req.body ?? {};

  if (typeof email !== 'string' || typeof password !== 'string') {
    return res.status(400).json({
      success: false,
      error: { message: 'Email and password are required.' },
    });
  }

  const customer = await Customer.findOne({ email: email.trim().toLowerCase() })
    .select('+password');
  const passwordMatches =
    customer && (await bcrypt.compare(password, customer.password));

  if (!passwordMatches) {
    return res.status(401).json({
      success: false,
      error: { message: 'Email or password is incorrect.' },
    });
  }

  const token = jwt.sign(
    { id: customer.id, role: customer.role },
    getJwtSecret(),
    { expiresIn: '1h' },
  );

  return res.status(200).json({
    success: true,
    data: {
      token,
      customer: publicCustomer(customer),
    },
  });
}
