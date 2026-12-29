'use client';

import { useState } from 'react';
import type { FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import styles from './RegisterForm.module.scss';

export default function RegisterForm() {
  const router = useRouter();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Registration failed');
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
    <section className={styles.register}>
      <div className={styles.formSection}>
        <div className={styles.mobileLogo}>
          <span>◇</span>
        </div>

        <div className={styles.heading}>
          <h2>Create your account</h2>
          <p>
            Join the community and start organizing your favorite developer
            resources.
          </p>
        </div>

        <div className={styles.card}>
          <button
            type="button"
            className={`${styles.socialButton} ${styles.desktopGithub}`}
            onClick={showDevelopmentAlert}
          >
            <span className={styles.githubIcon}>⌘</span>
            Continue with GitHub
          </button>

          <div className={`${styles.divider} ${styles.desktopDivider}`}>
            <span>OR REGISTER WITH EMAIL</span>
          </div>

          <form onSubmit={handleSubmit}>
            <div className={styles.field}>
              <label htmlFor="name">Full Name</label>
              <input
                id="name"
                type="text"
                placeholder="Jane Doe"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
              />
              <small>Enter your name as it appears on your profile.</small>
            </div>

            <div className={styles.field}>
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                type="email"
                placeholder="jane@company.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
              <small>We'll never share your email with anyone.</small>
            </div>

            <div className={styles.field}>
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                minLength={6}
                required
              />
              <small>Must be at least 6 characters long.</small>
            </div>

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
              {isLoading ? 'Creating account...' : 'Create account'}
              {!isLoading && <span aria-hidden="true">›</span>}
            </button>
          </form>

          <button
            type="button"
            className={`${styles.socialButton} ${styles.mobileGithub}`}
            onClick={showDevelopmentAlert}
          >
            <span className={styles.githubIcon}>⌘</span>
            Sign up with GitHub
          </button>

          <p className={styles.legal}>
            By creating an account, you agree to our
            <Link href="/terms"> Terms of Service </Link>
            and
            <Link href="/privacy"> Privacy Policy</Link>.
          </p>

          <div className={styles.signup}>
            <p>Already have an account?</p>
            <Link href="/login">Sign In</Link>
          </div>
        </div>
      </div>

      <div className={styles.intro}>
        <span className={styles.version}>YOUR DEVELOPER WORKSPACE</span>

        <h1>
          Your home for all things
          <span> development.</span>
        </h1>

        <p>
          Discover, save, organize, and share useful developer resources.
          Keep your favourite tools, documentation, and learning materials
          together in one place.
        </p>

        <div className={styles.highlights}>
          <div>
            <strong>Save</strong>
            <span>Keep useful resources in one place.</span>
          </div>

          <div>
            <strong>Organize</strong>
            <span>Manage resources with tags and search.</span>
          </div>

          <div>
            <strong>Share</strong>
            <span>Discover resources shared by developers.</span>
          </div>
        </div>
      </div>
    </section>
  );
}