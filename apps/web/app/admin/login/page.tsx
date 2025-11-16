import { redirect } from 'next/navigation';

const ADMIN_EMAIL = 'admin@tape.club';
const ADMIN_PASSWORD = 'changeme123';

async function login(formData: FormData) {
  'use server';

  const email = String(formData.get('email') ?? '');
  const password = String(formData.get('password') ?? '');

  // Check ultra simple pour le prototype
  if (email !== ADMIN_EMAIL || password !== ADMIN_PASSWORD) {
    redirect('/admin/login?error=invalid');
  }

  // Succès -> on redirige vers la page admin principale
  redirect('/admin');
}

export default function AdminLoginPage({
  searchParams,
}: {
  searchParams?: { error?: string };
}) {
  const hasError = searchParams?.error === 'invalid';

  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'flex-start',
        padding: '2rem',
        background: 'radial-gradient(circle at top, #1b2140, #050710)',
        color: 'white',
        fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
      }}
    >
      <div style={{ maxWidth: 360, width: '100%' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '0.5rem' }}>
          Tape Club
        </h1>
        <p style={{ marginBottom: '2rem', opacity: 0.8 }}>Back-office admin</p>

        <form action={login} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <label style={{ fontSize: '0.9rem' }}>
            Email admin
            <input
              name="email"
              type="email"
              defaultValue="admin@tape.club"
              style={{
                width: '100%',
                marginTop: '0.25rem',
                padding: '0.5rem 0.75rem',
                borderRadius: 6,
                border: '1px solid #333',
                backgroundColor: 'rgba(0,0,0,0.4)',
                color: 'white',
              }}
            />
          </label>

          <label style={{ fontSize: '0.9rem' }}>
            Mot de passe
            <input
              name="password"
              type="password"
              defaultValue="changeme123"
              style={{
                width: '100%',
                marginTop: '0.25rem',
                padding: '0.5rem 0.75rem',
                borderRadius: 6,
                border: '1px solid #333',
                backgroundColor: 'rgba(0,0,0,0.4)',
                color: 'white',
              }}
            />
          </label>

          {hasError && (
            <p style={{ color: '#ff5b5b', fontSize: '0.85rem' }}>
              Identifiants invalides. Réessaye avec admin@tape.club / changeme123.
            </p> )}

          <button
            type="submit"
            style={{
              marginTop: '0.5rem',
              padding: '0.6rem 0.75rem',
              borderRadius: 999,
              border: 'none',
              background:
                'linear-gradient(135deg, #f97316, #ec4899)',
              color: 'white',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Se connecter
          </button>
        </form>
      </div>
    </main>
  );
}
