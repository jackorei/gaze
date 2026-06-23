'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'

export default function SignUp() {
  const [step, setStep] = useState(1)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('')
  const router = useRouter()
  const supabase = createClient()

  const handleSignUp = async () => {
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { role }
      }
    })

    if (error) alert(error.message)
    else {
        alert('Check your email!')
        if (role == 'male') {
            router.push('/profile/setup')
        } else {
            router.push('/rate')
        }
    }
  }

  if (step === 1) {
    return (
        <div>
            <h1>Are you a male or a female?</h1>
            <button onClick={() => { setRole('male'); setStep(2) }}>Male</button>
            <button onClick={() => { setRole('female'); setStep(2) }}>Female</button>
        </div>
    )
  }

  if (step === 2) {
    return (
    <div>
      <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
      <input placeholder="Password" type="password" onChange={e => setPassword(e.target.value)} />
      <button onClick={handleSignUp}>Sign Up</button>
    </div>
  )
  }

}