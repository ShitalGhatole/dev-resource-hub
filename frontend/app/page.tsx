import { getResources } from '../lib/api/resources';
import { getTags } from '../lib/api/tags';
import type { Resource, Tag } from '../lib/types/resource';
import CategoryFilter from './components/CategoryFilter/CategoryFilter';
import DashboardHeader from './components/DashboardHeader/DashboardHeader';
import DashboardLayout from './components/DashboardLayout/DashboardLayout';
import DashboardSidebar from './components/DashboardSidebar/DashboardSidebar';
import MobileBottomNav from './components/MobileBottomNav/MobileBottomNav';
import ResourceList from './components/ResourceList/ResourceList';
import SearchBar from './components/SearchBar/SearchBar';
import { cookies } from 'next/headers';
import { getCurrentUser } from '../lib/api/auth';
import type { User } from '../lib/types/auth';

interface HomeProps {
  searchParams: Promise<{
    search?: string;
    tag?: string;
  }>;
}

export default async function Home({ searchParams }: HomeProps) {
  const params = await searchParams;

  const search = params.search || '';
  const selectedTag = params.tag || '';

  let resources: Resource[] = [];
  let tags: Tag[] = [];
  let errorMessage = '';

  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;

  let user: User | null = null;

  const [resourcesResult, tagsResult, userResult] =
    await Promise.allSettled([
      getResources(search, selectedTag),
      getTags(),
      token ? getCurrentUser(token) : Promise.resolve(null),
    ]);

  if (resourcesResult.status === 'fulfilled') {
    resources = resourcesResult.value;
  } else {
    console.error('Failed to fetch resources:', resourcesResult.reason);
    errorMessage = 'Unable to load resources. Please try again later.';
  }

  if (tagsResult.status === 'fulfilled') {
    tags = tagsResult.value;
  } else {
    console.error('Failed to fetch tags:', tagsResult.reason);
  }

  if (userResult.status === 'fulfilled' && userResult.value) {
    user = userResult.value.user;
  }

  return (
    <>
      <DashboardLayout
        header={
          <DashboardHeader
            searchBar={<SearchBar defaultValue={search} />}
            user={user}
          />
        }
        sidebar={
          <DashboardSidebar
            tags={tags}
            selectedTag={selectedTag}
          />
        }
        mobileFilters={
          <CategoryFilter
            tags={tags}
            selectedTag={selectedTag}
          />
        }
      >
        {errorMessage ? (
          <p role="alert">{errorMessage}</p>
        ) : (
          <ResourceList resources={resources} user={user} />
        )}
      </DashboardLayout>

      <MobileBottomNav />
    </>
  );
}