import { Link } from 'react-router';

export function InvitesPage() {
  return (
    <div>
      <h1 className='text-2xl font-bold'>My invites</h1>
      <Link className="text-sm underline" to="/">
        Home
      </Link>
    </div>
  );
}
