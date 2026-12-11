import { useActionState } from 'react';
import { login } from '../api/auth';
import { useAuth } from '../auth/useAuth';
import { Button } from './ui/Button';
import { Input } from './ui/Input';

type State = {
  error: string | null;
  email: string;
};

const initialState: State = { error: null, email: '' };

export function LoginForm() {
  const { login: saveToken } = useAuth();

  async function loginAction(
    _prevState: State,
    formData: FormData,
  ): Promise<State> {
    const email = String(formData.get('email'));
    const password = String(formData.get('password'));

    try {
      const result = await login(email, password);

      saveToken(result.token);

      return {
        error: null,
        email,
      };
    } catch (err) {
      return {
        error: err instanceof Error ? err.message : 'Login error',
        email,
      };
    }
  }
  const [state, formAction, isPending] = useActionState(
    loginAction,
    initialState,
  );

  return (
    <form
      action={formAction}
      className="w-full max-w-sm bg-white rounded-xl shadow-md p-6 flex flex-col gap-4"
    >
      <h1 className="text-xl font-semibold text-gray-900">Log in to GymBook</h1>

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
        autoComplete="current-password"
      />

      <Button type="submit" disabled={isPending} className="w-full">
        {isPending ? 'Logging in...' : 'Log in'}
      </Button>

      {state.error && (
        <p role="alert" className="text-sm text-red-600">
          {state.error}
        </p>
      )}
    </form>
  );
}
