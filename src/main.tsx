import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { HelmetProvider } from 'react-helmet-async';
import { PageSEOHead } from './components/PageSEOHead';
import CarVehicleInfo from './pages/CarVehicleInfo';
import CarVehicleGuide from './pages/CarVehicleGuide';
import ObdCodes from './pages/ObdCodes';
import ObdCodeReport from './pages/ObdCodeReport';
import './index.css';
const query = new QueryClient({defaultOptions:{queries:{retry:1,refetchOnWindowFocus:false}}});
createRoot(document.getElementById('root')!).render(<React.StrictMode><HelmetProvider><QueryClientProvider client={query}><BrowserRouter><PageSEOHead/>
<nav aria-label="Main navigation" className="car-page border-b border-border bg-background"><div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-4"><Link to="/" className="text-xl font-extrabold">CarVehicleInfo</Link><Link to="/codes" className="font-semibold text-primary">Check Engine Codes</Link></div></nav>
<Routes><Route path="/" element={<CarVehicleInfo/>}/><Route path="/car-vehicle-info" element={<CarVehicleInfo/>}/><Route path="/car-vehicle-info/:year/:make/:model" element={<CarVehicleGuide/>}/><Route path="/codes" element={<ObdCodes/>}/><Route path="/codes/:code" element={<ObdCodeReport/>}/><Route path="/codes/:code/:vehicle" element={<ObdCodeReport/>}/><Route path="*" element={<main className="car-page min-h-screen bg-background p-12"><h1 className="text-3xl font-bold">Page not found</h1><Link to="/">Find your vehicle</Link></main>}/></Routes>
</BrowserRouter></QueryClientProvider></HelmetProvider></React.StrictMode>);
