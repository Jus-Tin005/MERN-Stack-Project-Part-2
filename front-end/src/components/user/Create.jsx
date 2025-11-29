import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

export const Create = () => {

  const navigate = useNavigate();
  
  const [form,setForm] = useState({
    username:'',
    email:'',
  });

  const [loading,setLoading] = useState(false);


  const [errors,setErrors] = useState({});

  const emailRegex = /\S+@\S+\.\S+/;

  const validateForm = ()=>{
    let newErrors = {};

    if(!form.username.trim()){
        newErrors.username = "Full Name is required";
    }

    if(!form.email.trim()){
      newErrors.email = "Email is required";
    }else if(!emailRegex.test(form.email)){
      newErrors.email = "Invalid Email Format!";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;

  }

  const  submitHandler =  async (e)=>{
    e.preventDefault();

    if(!validateForm()) return;

    setLoading(true);

    // Clear Previous Erros
    setErrors({});

    
    try{
      await axios.post('http://localhost:5000/user/store',form);
      navigate('/');
    }catch(err){
      if(err.response && err.response.status == 400){
        setErrors({email:err.response.data.msg});
      }else{
        console.log(err);
      }
    } finally {
      setLoading(false);
    }
    
  }

  const formLoading =  loading ? (<span className="spinner-border spinner-border-sm" role="status"><span className="visually-hidden">Submitting...</span></span>) : (<span>Submit</span>);
  

  const changeHandler = e=>{
    e.preventDefault();
    setForm({
      ...form,
      [e.target.name]:e.target.value
    });

    // Clear error when user types
    setErrors({
      ...errors,
      [e.target.name]:""
    });


  }

  return (
    <div className="container p-3">
      <div className="row">
        <div className="col-md-6 mx-auto">
          <form onSubmit={submitHandler}>
            <div className="card">
              <div className="card-header">
                <h3 className="card-title">Add New Users</h3>
              </div>
              <div className="card-body">
                <div className="form-group">
                  <label>Full Name:</label>
                  <input
                    type="text"
                    name="username"
                    className="form-control"
                    placeholder="Enter Full Name"
                    onChange={changeHandler}
                    value={form.username}
                  />
                  {errors.username && <small className="text-danger">{errors.username}</small>}
                </div>
                <div className="form-group">
                  <label>Email:</label>
                  <input
                    type="email"
                    name="email"
                    className="form-control"
                    placeholder="Enter Email"
                    onChange={changeHandler}
                    value={form.email}
                  />
                  {errors.email && <small className="text-danger">{errors.email}</small>}
                </div>
              </div>
              <div className="card-footer text-end">
                <Link to="/">
                  <button
                    type="button"
                    className="btn btn-sm btn-secondary me-2"
                  >
                    Back
                  </button>
                </Link>
                <button type="submit" className="btn btn-sm btn-primary">
                  {formLoading}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
