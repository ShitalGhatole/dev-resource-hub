import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { getCurrentUser } from '../../lib/api/auth';
import AddResourceForm from '../components/AddResourceForm/AddResourceForm';

export default async function AddResourcePage() {
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;

  if (!token) {
    redirect('/login');
  }

  try {
    await getCurrentUser(token);
  } catch {
    redirect('/login');
  }

  return <AddResourceForm />;
}
