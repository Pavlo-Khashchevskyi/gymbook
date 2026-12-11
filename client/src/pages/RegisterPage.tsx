import { Link, useSearchParams } from 'react-router';
import { RegisterForm } from '../components/RegisterForm';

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

  return <RegisterForm token={token} />;
}
