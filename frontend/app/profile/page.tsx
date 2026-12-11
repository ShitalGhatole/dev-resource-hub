import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { getCurrentUser } from '../../lib/api/auth';
import ProfileDetails from '../components/ProfileDetails/ProfileDetails';

export default async function ProfilePage() {
  const token = (await cookies()).get('token')?.value;

  if (!token) {
    redirect('/login');
  }

  try {
    const { user } = await getCurrentUser(token);

    return <ProfileDetails user={user} />;
  } catch {
    redirect('/login');
  }
}