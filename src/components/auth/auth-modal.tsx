'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { X, Loader2 } from 'lucide-react';
import { useUIStore } from '@/store/ui-store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export function AuthModal() {
  const { isAuthModalOpen, authModalMode, authModalMessage, closeAuthModal, setAuthModalMode } =
    useUIStore();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isAuthModalOpen) return null;

  const resetForm = () => {
    setEmail('');
    setPassword('');
    setName('');
    setError('');
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const res = await signIn('credentials', {
      email,
      password,
      redirect: false,
    });

    setLoading(false);

    if (res?.error) {
      setError("Email yoki parol noto'g'ri");
      return;
    }

    resetForm();
    closeAuthModal();
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const res = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, name }),
    });

    const data = await res.json();

    if (!res.ok) {
      setError(data.error ?? 'Xatolik yuz berdi');
      setLoading(false);
      return;
    }

    const loginRes = await signIn('credentials', {
      email,
      password,
      redirect: false,
    });

    setLoading(false);

    if (loginRes?.error) {
      setError("Ro'yxatdan o'tdingiz, lekin kirishda xatolik. Qayta kiring.");
      setAuthModalMode('login');
      return;
    }

    resetForm();
    closeAuthModal();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
      <div className="relative w-full max-w-sm rounded-2xl border border-border bg-surface p-6">
        <button
          onClick={() => {
            resetForm();
            closeAuthModal();
          }}
          className="absolute right-4 top-4 text-muted hover:text-foreground"
        >
          <X className="h-5 w-5" />
        </button>

        <h2 className="text-xl font-bold text-foreground">
          {authModalMode === 'login' ? 'Kirish' : "Ro'yxatdan o'tish"}
        </h2>

        {authModalMessage && <p className="mt-1 text-sm text-muted">{authModalMessage}</p>}

        <form
          onSubmit={authModalMode === 'login' ? handleLogin : handleRegister}
          className="mt-5 flex flex-col gap-3"
        >
          {authModalMode === 'register' && (
            <Input
              placeholder="Ism"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          )}
          <Input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <Input
            type="password"
            placeholder="Parol"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
          />

          {error && <p className="text-sm text-red-400">{error}</p>}

          <Button type="submit" disabled={loading} className="mt-1 w-full">
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            {authModalMode === 'login' ? 'Kirish' : "Ro'yxatdan o'tish"}
          </Button>
        </form>

        <p className="mt-4 text-center text-sm text-muted">
          {authModalMode === 'login' ? (
            <>
              Akkountingiz yoqmi?{' '}
              <button
                onClick={() => {
                  resetForm();
                  setAuthModalMode('register');
                }}
                className="font-medium text-primary hover:underline"
              >
                Ro'yxatdan o'ting
              </button>
            </>
          ) : (
            <>
              Akkountingiz bormi?{' '}
              <button
                onClick={() => {
                  resetForm();
                  setAuthModalMode('login');
                }}
                className="font-medium text-primary hover:underline"
              >
                Kiring
              </button>
            </>
          )}
        </p>

        {authModalMode === 'login' && (
          <p className="mt-3 text-center text-xs text-muted">Demo: demo@lab.edu / demo1234</p>
        )}
      </div>
    </div>
  );
}
