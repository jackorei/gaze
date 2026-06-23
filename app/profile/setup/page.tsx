'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'


export default function ProfileSetup() {
    const supabase = createClient()
    const router = useRouter()
    const [name, setName] = useState('')
    const [age, setAge] = useState('')

    const handleSubmit = async () => {
        const { data: { user }} = await supabase.auth.getUser()

        if (!user) {
            alert('You need to be logged in.')
            return
        }

        const { error } = await supabase
            .from('profiles')
            .insert({
                id: user.id,
                role: user.user_metadata.role,
                first_name: name,
                age: Number(age),
            })

            if (error) alert(error.message)
            else {
                router.push('/profile')
            }
                
    }

    return (
        <div>
            <h1>Setup your profile</h1>
            <input placeholder="Name" onChange={e => setName(e.target.value)} />
            <input placeholder="Age" onChange={e => setAge(e.target.value)} />
            <button onClick={handleSubmit}>Confirm</button>
        </div>
    )


}

