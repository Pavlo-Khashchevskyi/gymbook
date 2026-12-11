import { useNavigate } from 'react-router';
import { register } from '../api/auth';
import { useActionState } from 'react';
import { Button } from './ui/Button';
import { Input } from './ui/Input';

type RegisterFormProps = { token: string };
type State = {
  error: string | null;
  email: string;
  firstName: string;
  lastName: string;
};

const initialState: State = {
  error: null,
  email: '',
  firstName: '',
  lastName: '',
};

export function RegisterForm({ token }: RegisterFormProps) {
  const navigate = useNavigate();

  async function registerAction(
    _prevState: State,
    formData: FormData,
  ): Promise<State> {
    const email = String(formData.get('email'));
    const password = String(formData.get('password'));
    const firstName = String(formData.get('firstName'));
    const lastName = String(formData.get('lastName'));

    try {
      await register({ token, email, password, firstName, lastName });

      navigate('/login');

      return {
        error: null,
        email,
        firstName,
        lastName,
      };
    } catch (err) {
      return {
        error: err instanceof Error ? err.message : 'Register error',
        email,
        firstName,
        lastName,
      };
    }
  }

  const [state, formAction, isPending] = useActionState(
    registerAction,
    initialState,
  );

  return (
    <form
      action={formAction}
      className="w-full max-w-sm bg-white rounded-xl shadow-md p-6 flex flex-col gap-4"
    >
      <h1 className="text-xl font-semibold text-gray-900">
        Register for GymBook
      </h1>

      <Input
        label="First Name"
        name="firstName"
        required
        defaultValue={state.firstName}
        autoComplete="given-name"
      />

      <Input
        label="Last Name"
        name="lastName"
        required
        defaultValue={state.lastName}
        autoComplete="family-name"
      />

      <Input
        label="Email"
        type="email"
        name="email"
        required
        defaultValue={state.email}
        autoComplete="email"
      />

      <Input
        label="Password"
        type="password"
        name="password"
        required
        autoComplete="new-password"
        minLength={8}
      />

      <Button type="submit" disabled={isPending} className="w-full">
        {isPending ? 'Registering...' : 'Register'}
      </Button>

      {state.error && (
        <p role="alert" className="text-sm text-red-600">
          {state.error}
        </p>
      )}
    </form>
  );
}
