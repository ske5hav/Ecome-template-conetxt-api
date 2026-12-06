
import React, { useContext } from 'react'
import { useForm } from 'react-hook-form'
import './losi.css'
import { Conexapi } from '../dadi/Conexapi.jsx'

const Login = () => {

  const {
    data,
    setIsAuthenticated,
    setIsLoggedIn
  } = useContext(Conexapi)

  const {
    register,
    reset,
    handleSubmit,
    formState: { errors }
  } = useForm({
    mode: "onChange",
    defaultValues: {
      email: "",
      password: ""
    }
  })

  const handleLogin = (formData) => {

    const user = data.find(
      (item) =>
        item.email === formData.email &&
        item.password === formData.password
    )

    if (user) {

      console.log("Login successful")
      alert("Login successful")

      const userData = {
        name: user.name,
        email: user.email
      }

      console.log("User Data:", userData)

      setIsAuthenticated(true)
      reset()

    } else {
      alert("Invalid email or password")
    }
  }

  return (
    <div>

      <form
        className="container"
        onSubmit={handleSubmit(handleLogin)}
      >

        <div className="login">

          <h1>Login</h1>

          <input
            type="email"
            placeholder="Enter your email"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: "Invalid email address"
              }
            })}
          />

          <p className="err">
            {errors.email && errors.email.message}
          </p>

          <input
            type="password"
            placeholder="Enter your password"
            {...register("password", {
              required: "Password is required",
              minLength: {
                value: 6,
                message: "Password must be at least 6 characters long"
              },
              maxLength: {
                value: 20,
                message: "Password must be at most 20 characters long"
              }
            })}
          />

          <p className="err">
            {errors.password && errors.password.message}
          </p>

          <button type="submit">Login</button>

          <p>
            Don't have an account?
            <span
              id="span"
              onClick={() => setIsLoggedIn(false)}
            >
              Register
            </span>
          </p>

        </div>
      </form>
    </div>
  )
}

export default Login
