import { projects } from '@/lib/portfolio';
import { CaseStudy, projectMetadata } from '@/components/case-study';
const project = projects[1];
export const dynamic = 'force-static';
export const metadata = projectMetadata(project);
export default function Page() {
  return <CaseStudy project={project} />;
}
