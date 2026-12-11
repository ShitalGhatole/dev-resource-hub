import { cookies } from 'next/headers';
import { notFound, redirect } from 'next/navigation';
import { getCurrentUser } from '../../../lib/api/auth';
import { getResources } from '../../../lib/api/resources';
import EditResourceForm from '../../components/EditResourceForm/EditResourceForm';

interface EditResourcePageProps {
  params: Promise<{ id: string }>;
}

export default async function EditResourcePage({
  params,
}: EditResourcePageProps) {
  const { id } = await params;
  const resourceId = Number(id);

  if (!Number.isInteger(resourceId) || resourceId <= 0) {
    notFound();
  }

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

  const resources = await getResources();
  const resource = resources.find((item) => item.id === resourceId);

  if (!resource) {
    notFound();
  }

  if (user.id !== resource.userId && user.role !== 'SUPER_ADMIN') {
    redirect('/');
  }

  return <EditResourceForm resource={resource} />;
}