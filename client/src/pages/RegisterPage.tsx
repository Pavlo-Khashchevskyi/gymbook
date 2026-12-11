import { Link, useSearchParams } from 'react-router';

export function RegisterPage() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');

  if (!token) {
    return (
      <div>
        <h1 className="text-red-500">Invalid invite link</h1>
        <Link to="/login" className="text-sm underline">
          Go to login
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold">Create your account</h1>
      <span>{token}</span>
    </div>
  );
}
