// src/pages/LoginPage.tsx
// Authentication page — login and registration

import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Heart, BookOpen, Brain, Shield } from 'lucide-react';

export default function LoginPage() {
  const { login, register } = useAuth();
  const [isRegister, setIsRegister] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    email: '',
    password: '',
    name: '',
    age: 18,
    exam_type: 'JEE',
    exam_date: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isRegister) {
        await register({
          email: form.email,
          password: form.password,
          name: form.name,
          age: form.age,
          exam_type: form.exam_type,
          exam_date: form.exam_date || undefined,
        });
      } else {
        await login(form.email, form.password);
      }
    } catch (err: any) {
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const updateForm = (field: string, value: any) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="auth-page">
      <div className="card auth-card fade-in">
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          <div style={{
            width: 56, height: 56, borderRadius: '50%',
            background: 'linear-gradient(135deg, var(--primary-400), var(--primary-600))',
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 15px rgba(99,102,241,0.3)',
            marginBottom: '1rem',
          }}>
            <Heart size={28} color="white" />
          </div>
          <h1 className="card-title">Mental Wellness Tracker</h1>
          <p className="card-subtitle" style={{ marginTop: '0.5rem' }}>
            {isRegister ? 'Create your safe space' : 'Welcome back'}
          </p>
        </div>

        {/* Features highlight (only on register) */}
        {isRegister && (
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '0.75rem', marginBottom: '1.5rem', textAlign: 'center',
          }}>
            {[
              { icon: <BookOpen size={18} />, label: 'Journal' },
              { icon: <Brain size={18} />, label: 'AI Insights' },
              { icon: <Shield size={18} />, label: 'Private' },
            ].map(({ icon, label }) => (
              <div key={label} style={{
                padding: '0.75rem 0.5rem', borderRadius: 'var(--radius-md)',
                background: 'var(--bg-input)', fontSize: 'var(--font-size-xs)',
                color: 'var(--text-secondary)',
              }}>
                <div style={{ color: 'var(--primary-400)', marginBottom: '0.25rem', display: 'flex', justifyContent: 'center' }}>{icon}</div>
                {label}
              </div>
            ))}
          </div>
        )}

        {/* Error message */}
        {error && (
          <div style={{
            padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)',
            background: 'var(--danger-soft)', color: 'var(--danger)',
            fontSize: 'var(--font-size-sm)', marginBottom: '1rem',
          }}>
            {error}
          </div>
        )}

        {/* Form */}
        <form className="auth-form" onSubmit={handleSubmit}>
          {isRegister && (
            <div className="input-group">
              <label className="input-label" htmlFor="name">Your Name</label>
              <input
                id="name"
                className="input"
                type="text"
                placeholder="What should we call you?"
                value={form.name}
                onChange={e => updateForm('name', e.target.value)}
                required
                aria-label="Your name"
              />
            </div>
          )}

          <div className="input-group">
            <label className="input-label" htmlFor="email">Email</label>
            <input
              id="email"
              className="input"
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={e => updateForm('email', e.target.value)}
              required
              aria-label="Email address"
            />
          </div>

          <div className="input-group">
            <label className="input-label" htmlFor="password">Password</label>
            <input
              id="password"
              className="input"
              type="password"
              placeholder="••••••••"
              value={form.password}
              onChange={e => updateForm('password', e.target.value)}
              required
              minLength={6}
              aria-label="Password"
            />
          </div>

          {isRegister && (
            <>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="input-group">
                  <label className="input-label" htmlFor="age">Age</label>
                  <input
                    id="age"
                    className="input"
                    type="number"
                    min={13} max={60}
                    value={form.age}
                    onChange={e => updateForm('age', parseInt(e.target.value))}
                    required
                    aria-label="Your age"
                  />
                </div>
                <div className="input-group">
                  <label className="input-label" htmlFor="exam_type">Exam</label>
                  <select
                    id="exam_type"
                    className="input"
                    value={form.exam_type}
                    onChange={e => updateForm('exam_type', e.target.value)}
                    aria-label="Exam type"
                  >
                    {['JEE', 'NEET', 'CUET', 'CAT', 'GATE', 'UPSC', 'BOARDS', 'OTHER'].map(t => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="input-group">
                <label className="input-label" htmlFor="exam_date">Exam Date (optional)</label>
                <input
                  id="exam_date"
                  className="input"
                  type="date"
                  value={form.exam_date}
                  onChange={e => updateForm('exam_date', e.target.value)}
                  aria-label="Exam date"
                />
              </div>
            </>
          )}

          <button
            className="btn btn-primary btn-lg w-full"
            type="submit"
            disabled={loading}
            style={{ marginTop: '0.5rem' }}
          >
            {loading ? 'Please wait...' : isRegister ? 'Create Account' : 'Sign In'}
          </button>
        </form>

        {/* Toggle login/register */}
        <p className="text-center text-sm text-muted" style={{ marginTop: '1.5rem' }}>
          {isRegister ? 'Already have an account?' : "Don't have an account?"}{' '}
          <button
            className="btn-ghost"
            style={{ color: 'var(--primary-400)', cursor: 'pointer', background: 'none', border: 'none', fontFamily: 'inherit', fontSize: 'inherit' }}
            onClick={() => { setIsRegister(!isRegister); setError(''); }}
          >
            {isRegister ? 'Sign in' : 'Create one'}
          </button>
        </p>

        {/* Demo account hint */}
        {!isRegister && (
          <div className="text-center text-xs text-muted" style={{ marginTop: '1rem', padding: '0.75rem', background: 'var(--bg-input)', borderRadius: 'var(--radius-md)' }}>
            <strong>Demo:</strong> Register with any email to get started.
            Your data stays private — no email verification needed.
          </div>
        )}
      </div>
    </div>
  );
}
