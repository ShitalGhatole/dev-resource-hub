'use client';
import { useState } from 'react';
import type { FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import styles from './LoginForm.module.scss';

export default function LoginForm() {
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [keepLoggedIn, setKeepLoggedIn] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Login failed');
      }

      router.push('/');
      router.refresh();
    } catch (error) {
      setError(
        error instanceof Error ? error.message : 'Something went wrong'
      );
    } finally {
      setIsLoading(false);
    }
  }

  function showDevelopmentAlert() {
    alert('This feature is currently under development.');
  }

  return (
    <section className={styles.login}>
      <div className={styles.mobileIntro}>
        <h1>Welcome back</h1>
        <p>Log in to access your saved resources and developer tools.</p>
      </div>

      <div className={styles.card}>
        <div className={styles.desktopIntro}>
          <h1>Welcome back</h1>
          <p>Enter your credentials to access your developer hub</p>
        </div>

        <button
          type="button"
          className={`${styles.socialButton} ${styles.desktopGithub}`}
          onClick={showDevelopmentAlert}
        >
          <span className={styles.githubIcon}>⌘</span>
          Continue with GitHub
        </button>

        <div className={`${styles.divider} ${styles.desktopDivider}`}>
          <span>OR CONTINUE WITH EMAIL</span>
        </div>

        <form onSubmit={handleSubmit}>
          <div className={styles.field}>
            <label htmlFor="email">Email address</label>
            <input
              id="email"
              type="email"
              placeholder="name@company.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>

          <div className={styles.field}>
            <div className={styles.passwordLabel}>
              <label htmlFor="password">Password</label>
              <button type="button" onClick={showDevelopmentAlert}>
                Forgot Password?
              </button>
            </div>

            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </div>

          <label className={styles.remember}>
            <input
              type="checkbox"
              checked={keepLoggedIn}
              onChange={(event) => setKeepLoggedIn(event.target.checked)}
            />
            <span>Keep me logged in</span>
          </label>

          {error && (
            <p className={styles.error} role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            className={styles.submitButton}
            disabled={isLoading}
          >
            {isLoading ? 'Logging in...' : 'Sign In'}
            {!isLoading && <span aria-hidden="true">→</span>}
          </button>
        </form>

        <div className={`${styles.divider} ${styles.mobileDivider}`}>
          <span>OR CONTINUE WITH</span>
        </div>

        <div className={styles.mobileSocial}>
          <button
            type="button"
            className={styles.socialButton}
            onClick={showDevelopmentAlert}
          >
            <span className={styles.githubIcon}>⌘</span>
            GitHub
          </button>

          <button
            type="button"
            className={styles.socialButton}
            onClick={showDevelopmentAlert}
          >
            <span className={styles.googleIcon}>G</span>
            Google
          </button>
        </div>

        <div className={styles.signup}>
          <p>Don't have an account yet?</p>
          <Link href="/register">Create your account</Link>
        </div>
      </div>

      <div className={styles.security}>
        <p>♙ &nbsp; SECURE 256-BIT SSL ENCRYPTION</p>
        <div>
          <Link href="/privacy">Privacy Policy</Link>
          <span>·</span>
          <Link href="/terms">Terms of Service</Link>
        </div>
      </div>
    </section>
  );
}
