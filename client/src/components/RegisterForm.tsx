import { useNavigate } from 'react-router';
import { register } from '../api/auth';
import { useActionState } from 'react';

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

const labelClass = 'flex flex-col gap-1 text-sm font-medium text-gray-700';
const inputClass =
  'rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900';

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

      <label className={labelClass}>
        First Name
        <input
          type="text"
          name="firstName"
          required
          defaultValue={state.firstName}
          className={inputClass}
          autoComplete="given-name"
        />
      </label>

      <label className={labelClass}>
        Last Name
        <input
          type="text"
          name="lastName"
          required
          defaultValue={state.lastName}
          className={inputClass}
          autoComplete="family-name"
        />
      </label>

      <label className={labelClass}>
        Email
        <input
          type="email"
          name="email"
          required
          defaultValue={state.email}
          autoComplete="email"
          className={inputClass}
        />
      </label>

      <label className={labelClass}>
        Password
        <input
          type="password"
          name="password"
          required
          autoComplete="new-password"
          className={inputClass}
          minLength={8}
        />
      </label>

      <button
        type="submit"
        disabled={isPending}
        className="w-full rounded-md bg-gray-900 py-2 text-white font-medium hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isPending ? 'Registering...' : 'Register'}
      </button>

      {state.error && (
        <p role="alert" className="text-sm text-red-600">
          {state.error}
        </p>
      )}
    </form>
  );
}
