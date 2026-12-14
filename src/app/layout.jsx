import './globals.css'
import { Inter, Inter_Tight, Bricolage_Grotesque, Plus_Jakarta_Sans } from 'next/font/google'

const sans = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' })
const display = Inter_Tight({ subsets: ['latin'], variable: '--font-display', display: 'swap' })
const head = Bricolage_Grotesque({ subsets: ['latin'], weight: ['600', '700', '800'], variable: '--font-head', display: 'swap' })
const body = Plus_Jakarta_Sans({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--font-body', display: 'swap' })

export const metadata = {
  title: 'Stephen Tao',
  description: 'Computer science student in Toronto. Projects, experience, and what I have been up to.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable} ${head.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  )
}
