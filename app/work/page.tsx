import {publicCases} from '@/lib/work-public';
import {WorkIndex} from '@/components/work-page';
import {funnelMeta} from '@/lib/funnel-meta';
export const dynamic='force-dynamic';
export const metadata=funnelMeta('/work');
export default async function Page(){return <WorkIndex rows={await publicCases()}/>;}
