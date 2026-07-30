import { redirect } from 'next/navigation';
import { isWorkspaceTool, workspaceRoutes } from '@/config/routes';

interface HomePageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const params = await searchParams;
  const requestedTool = Array.isArray(params.tool) ? params.tool[0] : params.tool;
  const tool = isWorkspaceTool(requestedTool) ? requestedTool : 'tasks';
  const destination = new URLSearchParams();
  const project = Array.isArray(params.project) ? params.project[0] : params.project;
  const subproject = Array.isArray(params.subproject) ? params.subproject[0] : params.subproject;

  if (project) destination.set('project', project);
  if (subproject) destination.set('subproject', subproject);

  const query = destination.toString();
  redirect(`${workspaceRoutes[tool]}${query ? `?${query}` : ''}`);
}
