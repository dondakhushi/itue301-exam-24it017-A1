import jwt from 'jsonwebtoken';

export default function authGuard(req, res, next) {
  const authorization = req.get('authorization');
  const match = authorization?.match(/^Bearer\s+(\S+)$/i);

  if (!match) {
    return res.status(401).json({
      success: false,
      error: { message: 'A valid Bearer token is required.' },
    });
  }

  if (!process.env.JWT_SECRET) {
    return next(new Error('JWT_SECRET is not configured.'));
  }

  try {
    const payload = jwt.verify(match[1], process.env.JWT_SECRET);

    if (!payload || typeof payload !== 'object' || !payload.id || !payload.role) {
      return res.status(401).json({
        success: false,
        error: { message: 'The token is invalid or expired.' },
      });
    }

    req.user = { id: payload.id, role: payload.role };
    return next();
  } catch {
    return res.status(401).json({
      success: false,
      error: { message: 'The token is invalid or expired.' },
    });
  }
}
