import PasswordForm from '../components/password-form';

export default function ChangePasswordPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,_rgba(244,114,182,0.25),_transparent_55%)] px-4 py-10">
      <div className="w-full max-w-md">
        <PasswordForm />
      </div>
    </main>
  );
}
