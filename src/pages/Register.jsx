import React from 'react'
import { useState } from 'react'
import Input from '../components/Input'
import Button from '../components/Button'

function Register() {
    const [name, setName] =useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const createAccount = (e) => {
        e.preventDefault();
        fetch(`http://localhost:3000/users?email=${email}`)
            .then((response) => {
                if (!response.ok) { throw new Error('Network response was not ok') }
                return response.json()
            })
            .then((users) => {
                const newUser = {
                    name: name,
                    email: email,
                    password: password
                }
                return fetch('http://localhost:3000/users', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(newUser)
                })
            }).then((response) => {
              return response.json()
            })
    }

  return (
      <main className="flex flex-1 items-center justify-content px-4 py-16">
          <form className="w-full max-w-md rounded-xl border-slate-200 bg-white p-6 
          "
              onSubmit={createAccount}
          >
          < h1 className="text-2xl font-bold text-slate-900">Create an account</h1>
          <p>Register with a name,email, and password</p>
          <div className="mt-6 flex flex-col gap-4">
              <Input
                  id="name"
                  label="Name"
                  placeholder="John"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
              />
              <Input
                  id="email"
                  label="Email"
                  placeholder="john@example.com"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  />
                    <Input
                  id="confirm-password"
                  label="Confirm Password"
                  placeholder="••••••••"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  />
              
                <Button type="submit">Create Account</Button>
              </div>
          </form>

      </main>
  )
}

export default Register