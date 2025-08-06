import { useState } from 'react'
import { useRouter } from 'next/router'
import { supabase } from '../src/utils/supabase'
import { Button, Input, Card, CardBody, Typography } from '@material-tailwind/react'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (error) {
        setError(error.message)
      } else if (data.user) {
        router.push('/dashboard')
      }
    } catch (err) {
      setError('An unexpected error occurred')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <Card className="w-full max-w-md">
        <CardBody className="p-8">
          <Typography variant="h4" color="blue-gray" className="text-center mb-6">
            Login
          </Typography>
          
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <Input
                type="email"
                label="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                crossOrigin={undefined}
              />
            </div>
            
            <div>
              <Input
                type="password"
                label="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                crossOrigin={undefined}
              />
            </div>
            
            {error && (
              <Typography color="red" className="text-sm">
                {error}
              </Typography>
            )}
            
            <Button
              type="submit"
              fullWidth
              loading={loading}
              className="mt-6"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </Button>
          </form>
        </CardBody>
      </Card>
    </div>
  )
}

