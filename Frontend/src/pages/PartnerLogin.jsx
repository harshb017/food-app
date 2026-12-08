import { Link,useNavigate } from 'react-router-dom'
import axios from 'axios'

function PartnerLogin() {
  const Navigate=useNavigate()
  const handleSubmit=(e)=>{
    e.preventDefault()

    const formdata=new FormData(e.currentTarget)

    axios.post("http://localhost:3000/api/auth/partner/login",{
      email:formdata.get("email"),
      pass:formdata.get("pass")

    },{withCredentials:true})

    .then(({data})=>console.log(data))
    .then(()=>Navigate("/Createfood"))
    .catch((requestError)=>{
      console.error(requestError.message)
    })



  }
  return (
    <main className="auth-page">
      <section className="auth-card" aria-labelledby="partner-login-title">
        <p className="auth-eyebrow">Food app partners</p>
        <h1 id="partner-login-title">Partner login</h1>
        <p className="auth-description">Welcome back. Enter your partner account details.</p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label htmlFor="partner-login-email">Email</label>
          <input
            autoComplete="email"
            id="partner-login-email"
            name="email"
            placeholder="you@example.com"
            required
            type="email"
          />

          <label htmlFor="partner-login-password">Password</label>
          <input
            autoComplete="current-password"
            id="partner-login-password"
            name="pass"
            placeholder="Enter your password"
            required
            type="password"
          />

          <button className="auth-submit" type="submit">Log in</button>
        </form>

        <p className="auth-switch">
          Want to join as a partner? <Link to="/partner/add">Sign up</Link>
        </p>
      </section>
    </main>
  )
}

export default PartnerLogin
