import '@/app/globals.css';
import {Admin} from '@/components/admin';
import {funnelMeta} from '@/lib/funnel-meta';
import '../admin.css';
import '../admin-operations.css';
import '../admin-expansion.css';
import '../admin-studio.css';

export const metadata=funnelMeta('/admin');
export default function AdminPage(){return <Admin/>}
