import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import './globals.css';

export const metadata = {
    title: 'Infra Tech Solution',
    description: 'Building Scalable Digital Solutions for Global Enterprises',
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body className="bg-slate-50 text-slate-900 overflow-x-hidden">
                <Navbar />
                <main className="min-h-screen">
                    {children}
                </main>
                <Footer />
            </body>
        </html>
    );
}
