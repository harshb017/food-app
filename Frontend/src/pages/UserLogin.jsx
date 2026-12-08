// import { Link } from 'react-router-dom'
import axios from "axios"
import {Link,useNavigate}from"react-router-dom"

function UserLogin() {
  const navigate = useNavigate()

  const handleSubmit= (e)=>{

    e.preventDefault()


    const foemData= new FormData(e.currentTarget)
    axios.post("http://localhost:3000/api/auth/user/login",{
      email:foemData.get("email"),
      pass:foemData.get("pass")
    },{withCredentials:true})
    .then(({data})=>console.log(data))
    .then(()=>navigate("/"))
    .catch((requestError)=>{
      console.error(requestError.message)
    })




  }
  return (
    <main className="auth-page">
      <section className="auth-card" aria-labelledby="user-login-title">
        <p className="auth-eyebrow">Food app</p>
        <h1 id="user-login-title">User login</h1>
        <p className="auth-description">Welcome back. Enter your details to continue.</p>

        <form className="auth-form" onSubmit={(handleSubmit)}>
          <label htmlFor="user-login-email">Email</label>
          <input
            autoComplete="email"
            id="user-login-email"
            name="email"
            placeholder="you@example.com"
            required
            type="email"
          />

          <label htmlFor="user-login-password">Password</label>
          <input
            autoComplete="current-password"
            id="user-login-password"
            name="pass"
            placeholder="Enter your password"
            required
            type="password"
          />

          <button className="auth-submit" type="submit" >Log in</button>
        </form>

        <p className="auth-switch">
          New to the food app? <Link to="/user/add">Sign up</Link>
        </p>
      </section>
    </main>
  )
}

export default UserLogin
