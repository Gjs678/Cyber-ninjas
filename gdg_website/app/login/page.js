'use client';
import { useState } from 'react';

export default function LoginPage() {
  const [role, setRole] = useState('user'); // 'user' or 'provider'

  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-2xl font-bold mb-4">Login as {role === 'user' ? 'User' : 'Provider'}</h1>
      
      <div className="flex gap-4 mb-6">
        <button onClick={() => setRole('user')} className={`p-2 ${role === 'user' ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}>User</button>
        <button onClick={() => setRole('provider')} className={`p-2 ${role === 'provider' ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}>Provider</button>
      </div>

      <form className="flex flex-col gap-3">
        <input type="email" placeholder="Email" className="border p-2" required />
        <input type="password" placeholder="Password" className="border p-2" required />
        <button type="submit" className="bg-green-500 text-white p-2 rounded">Login</button>
      </form>
    </div>
  );
}