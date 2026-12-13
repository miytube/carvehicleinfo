import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { usePageSEOState } from '@/hooks/usePageSEO';
export function PageSEOHead(){
 const loc=useLocation(); const entry=usePageSEOState(); const active=entry?.locationKey===loc.key?entry:undefined;
 const path=active?.path==='/car-vehicle-info'?'/':active?.path || loc.pathname;
 const url=new URL(path,import.meta.env.VITE_SITE_URL || window.location.origin).href;
 const title=active?.title || 'CarVehicleInfo — Your car, understood.';
 return <Helmet><title>{title}</title><meta name="description" content={active?.description || 'Specs, fluids, recalls, repair help and check engine codes for your car.'}/><link rel="canonical" href={url}/><meta property="og:title" content={title}/><meta property="og:url" content={url}/></Helmet>;
}
