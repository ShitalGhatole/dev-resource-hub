import { getResources } from '../lib/api/resources';
import { getTags } from '../lib/api/tags';
import type { Resource, Tag } from '../lib/types/resource';

import DashboardLayout from './components/DashboardLayout/DashboardLayout';
import DashboardHeader from './components/DashboardHeader/DashboardHeader';
import DashboardSidebar from './components/DashboardSidebar/DashboardSidebar';
import MobileBottomNav from './components/MobileBottomNav/MobileBottomNav';
import SearchBar from './components/SearchBar/SearchBar';
import CategoryFilter from './components/CategoryFilter/CategoryFilter';
import ResourceList from './components/ResourceList/ResourceList';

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

  try {
    [resources, tags] = await Promise.all([
      getResources(search, selectedTag),
      getTags(),
    ]);
  } catch (error) {
    console.error('Failed to fetch dashboard data:', error);
    errorMessage = 'Unable to load resources. Please try again later.';
  }

  return (
    <>
      <DashboardLayout
        header={
          <DashboardHeader
            searchBar={<SearchBar defaultValue={search} />}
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
          <ResourceList resources={resources} />
        )}
      </DashboardLayout>

      <MobileBottomNav />
    </>
  );
}
