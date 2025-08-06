import type { AppProps } from 'next/app'
import { ThemeProvider } from '@material-tailwind/react'
import '../src/app/globals.css'

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ThemeProvider>
      <Component {...pageProps} />
    </ThemeProvider>
  )
}

