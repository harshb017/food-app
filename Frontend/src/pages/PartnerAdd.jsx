import { Link ,useNavigate} from 'react-router-dom'
import axios from 'axios'



function PartnerAdd() {
  const Navigate=useNavigate()
  const handleSubmit = (event) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    axios.post("http://localhost:3000/api/auth/partner/add",{
      name: formData.get("name"),
      email: formData.get("email"),
      pass: formData.get("pass")
      

    },{withCredentials:true})
    .then(({data})=>console.log(data))
    .then(()=>Navigate("/Createfood"))
    .catch((requestError)=>{
      console.error(requestError.message)
    })
  }
  return (
    <main className="auth-page">
      <section className="auth-card" aria-labelledby="partner-add-title">
        <p className="auth-eyebrow">Food app partners</p>
        <h1 id="partner-add-title">Create partner account</h1>
        <p className="auth-description">Register your partner account to get started.</p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label htmlFor="partner-name">Business or partner name</label>
          <input
            autoComplete="organization"
            id="partner-name"
            name="name"
            placeholder="Your business name"
            required
          />

          <label htmlFor="partner-email">Email</label>
          <input
            autoComplete="email"
            id="partner-email"
            name="email"
            placeholder="you@example.com"
            required
            type="email"
          />

          <label htmlFor="partner-password">Password</label>
          <input
            autoComplete="new-password"
            id="partner-password"
            name="pass"
            placeholder="Create a password"
            required
            type="password"
          />

          <button className="auth-submit" type="submit">Create partner account</button>
        </form>

        <p className="auth-switch">
          Already a partner? <Link to="/partner/login">Log in</Link>
        </p>
      </section>
    </main>
  )
}


export default PartnerAdd
