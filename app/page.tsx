import {HomeFunnel} from '@/components/funnel-pages';
import {funnelMeta} from '@/lib/funnel-meta';
export const metadata=funnelMeta('/');
export default function Home(){return <HomeFunnel/>}
