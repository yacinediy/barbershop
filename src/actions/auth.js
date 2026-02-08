'use server'

import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import db from '@/lib/db'

export async function login(formData) {
    const email = formData.get('email')
    const password = formData.get('password')

    try {
        const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email)

        // Simple comparison for now (not production safe if plain text was not intended, but in db.js we seeded plain text)
        // If using bcrypt in future, use bcrypt.compareSync(password, user.password)

        if (!user || user.password !== password) {
            return { error: 'Invalid credentials' }
        }

        // Set cookie
        // Note: In Next.js Server Actions, cookies is async read-only in some versions? No, cookies() is synchronous in recent or awaits?
        // cookies().set() is available.

        (await cookies()).set('admin-token', 'authenticated', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            maxAge: 60 * 60 * 24 * 7 // 1 week
        })

    } catch (err) {
        console.error(err);
        return { error: 'Login failed' }
    }

    redirect('/admin/dashboard')
}
