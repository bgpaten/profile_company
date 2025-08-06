import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import { supabase } from '../src/utils/supabase'
import { Button, Typography } from '@material-tailwind/react'
import { User } from '@supabase/supabase-js'

export default function Dashboard() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      
      if (!user) {
        router.push('/login')
      } else {
        setUser(user)
      }
      setLoading(false)
    }

    getUser()
  }, [router])

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/login')
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Typography variant="h5">Loading...</Typography>
      </div>
    )
  }

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <Typography variant="h2" color="blue-gray">
            Dashboard
          </Typography>
          <Button onClick={handleLogout} color="red">
            Logout
          </Button>
        </div>
        
        <div className="bg-white rounded-lg shadow-md p-6">
          <Typography variant="h5" className="mb-4">
            Welcome, {user.email}!
          </Typography>
          <Typography color="gray">
            You have successfully logged in to the dashboard.
          </Typography>
        </div>
      </div>
    </div>
  )
}

