
import React, { useContext } from 'react'
import { useForm } from 'react-hook-form'
import './losi.css'
import { Conexapi } from '../dadi/Conexapi.jsx'

const Signup = () => {

  const {
    data,
    setData,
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
      name: "",
      email: "",
      password: ""
    }
  })

  const handleform = (formData) => {

    console.log(formData)

    setData(prevData => [...prevData, formData])

    alert("Signup successful")

    reset()
  }

  return (
    <div>

      <form
        className="container"
        onSubmit={handleSubmit(handleform)}
      >

        <div className="login">

          <h1>Sign Up</h1>

          <input
            type="text"
            placeholder="Enter your name"
            {...register("name", {
              required: "Name is required",
              pattern: {
                value: /^[A-Za-z]+$/,
                message: "Name must contain only letters"
              }
            })}
          />

          <p className="err">
            {errors.name && errors.name.message}
          </p>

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

          <button type="submit">Sign Up</button>

          <p>
            You already have an account?
            <span
              id="span"
              onClick={() => setIsLoggedIn(true)}
            >
              Login
            </span>
          </p>

        </div>
      </form>
    </div>
  )
}

export default Signup
