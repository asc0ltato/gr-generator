import './globals.css';

export const metadata = {
    title: 'QR Code Generator',
    description: 'Generate and customize QR codes',
};

export default function RootLayout({ children }) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body suppressHydrationWarning>
                {children}
            </body>
        </html>
    )
}