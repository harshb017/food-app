import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
// import {useNevigate} from 'react-router-dom'  



function AddUser() {
  const navigate = useNavigate()
  const handleSubmit = (event) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)

    axios.post(
      'http://localhost:3000/api/auth/user/adduser',
      {
        name: formData.get('name'),
        email: formData.get('email'),
        pass: formData.get('pass'),
      },
      { withCredentials: true },
    )
      .then(({ data }) => console.log(data))
      .then(() => navigate("/"))
      .catch((requestError) => {
        console.error(requestError.message)
      })

  }

  return (
    <main className="auth-page">
      <section className="auth-card" aria-labelledby="add-user-title">
        <p className="auth-eyebrow">Food app</p>
        <h1 id="add-user-title">Create user account</h1>
        <p className="auth-description">Create your account to get started.</p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label htmlFor="user-name">Full name</label>
          <input
            autoComplete="name"
            id="user-name"
            name="name"
            placeholder="Your name"
            required
          />

          <label htmlFor="user-email">Email</label>
          <input
            autoComplete="email"
            id="user-email"
            name="email"
            placeholder="you@example.com"
            required
            type="email"
          />

          <label htmlFor="user-password">Password</label>
          <input
            autoComplete="new-password"
            id="user-password"
            name="pass"
            placeholder="Create a password"
            required
            type="password"
          />

          <button className="auth-submit" type="submit">Create account</button>
        </form>

        <p className="auth-switch">
          Already have a user account? <Link to="/user/login">Log in</Link>
        </p>
      </section>
    </main>
  )
}

export default AddUser
