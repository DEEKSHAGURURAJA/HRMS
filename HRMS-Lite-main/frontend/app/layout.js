import './globals.css'
import Navbar from './components/Navbar'

export const metadata = {
  title: 'HRMS Lite',
  description: 'Human Resource Management System',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{backgroundColor: '#f8fafc', minHeight: '100vh'}}>
        <Navbar />
        <main style={{maxWidth: '1200px', margin: '0 auto', padding: '32px 24px'}}>
          {children}
        </main>
      </body>
    </html>
  )
}