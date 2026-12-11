import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { getCurrentUser } from '../../../lib/api/auth';
import UserManagement from '../../components/UserManagement/UserManagement';

export default async function AdminUsersPage() {
  const token = (await cookies()).get('token')?.value;

  if (!token) {
    redirect('/login');
  }

  let user;

  try {
    const response = await getCurrentUser(token);
    user = response.user;
  } catch {
    redirect('/login');
  }

  if (user.role !== 'SUPER_ADMIN') {
    redirect('/');
  }

  return <UserManagement />;
}