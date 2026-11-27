import type { Metadata } from 'next';
import './globals.css';
import Shell from '@/components/Shell';
export const metadata: Metadata = { title: 'Muazzam Rana — Creative Developer', description: 'Portfolio of Muazzam Rana — developer building interactive digital experiences.' };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body><Shell>{children}</Shell></body></html>; }
