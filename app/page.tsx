import {HomeFunnel} from '@/components/home-funnel';
import {funnelMeta} from '@/lib/funnel-meta';
export const metadata=funnelMeta('/');
export default function Home(){return <HomeFunnel/>}
