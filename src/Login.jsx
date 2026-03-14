import React from 'react'

const Login = () => {
  return (
    <div>
        <div class="loginform">
            <form method='post'>
                <h1 class="heading">Login Form</h1>
                <div class="boxes">
                    <input type="text" name="username" placeholder='Username'/><br/><br/>
                    <input type="text" name="password" placeholder='Password' /><br/><br/>
                    <input type="submit" name="login" value="Login"/>
                </div>
            </form>
        </div>
    </div>
  )
}

export default Login