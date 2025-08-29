import { supabaseAdmin } from '../config/supabase.js';
import { AppError, handleAsync } from '../utils/errorHandler.js';
import { registerSchema, loginSchema } from '../validation/schemas.js';

export const register = handleAsync(async (req, res) => {
  const { error, value } = registerSchema.validate(req.body);
  if (error) {
    throw new AppError(error.details.map(d => d.message).join(', '), 400);
  }

  const { email, password } = value;

  const { data, error: authError } = await supabaseAdmin.auth.admin.createUser({
    email,
    password,
    email_confirm: true
  });

  if (authError) {
    throw new AppError(authError.message, 400);
  }

  res.status(201).json({
    success: true,
    data: {
      user: {
        id: data.user.id,
        email: data.user.email,
        created_at: data.user.created_at
      }
    },
    message: 'User registered successfully'
  });
});

export const login = handleAsync(async (req, res) => {
  const { error, value } = loginSchema.validate(req.body);
  if (error) {
    throw new AppError(error.details.map(d => d.message).join(', '), 400);
  }

  const { email, password } = value;

  const { data, error: authError } = await supabaseAdmin.auth.signInWithPassword({
    email,
    password
  });

  if (authError) {
    throw new AppError('Invalid credentials', 401);
  }

  res.json({
    success: true,
    data: {
      user: {
        id: data.user.id,
        email: data.user.email
      },
      session: {
        access_token: data.session.access_token,
        refresh_token: data.session.refresh_token,
        expires_at: data.session.expires_at
      }
    },
    message: 'Login successful'
  });
});

export const refreshToken = handleAsync(async (req, res) => {
  const { refresh_token } = req.body;

  if (!refresh_token) {
    throw new AppError('Refresh token is required', 400);
  }

  const { data, error } = await supabaseAdmin.auth.refreshSession({
    refresh_token
  });

  if (error) {
    throw new AppError('Invalid refresh token', 401);
  }

  res.json({
    success: true,
    data: {
      session: {
        access_token: data.session.access_token,
        refresh_token: data.session.refresh_token,
        expires_at: data.session.expires_at
      }
    }
  });
});