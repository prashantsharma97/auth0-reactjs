import { useState } from 'react'
import './App.css'
import { useAuth0 } from '@auth0/auth0-react'

function App() {
  const { user, loginWithRedirect, isAuthenticated, logout } = useAuth0();
  console.log(user, "userinfo");

  return (
    <>
      <div>
        <h1>Login with Auth0</h1>
        <h1>{isAuthenticated && user.name}</h1>
        {
          isAuthenticated ? <button onClick={() => logout()}>Logout</button>
            : <button onClick={() => loginWithRedirect()}>Login</button>

        }
      </div>

    </>
  )
}

export default App
