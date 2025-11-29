import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import axios from "axios";

export const Edit = () => {

  const [form,setForm] = useState({
    username:'',
    email:'',
  });

  const navigate = useNavigate();
  const {id} = useParams();


  useEffect(()=>{
    axios.get('http://localhost:5000/user/edit/'+id)
    .then(res=>{
      if(res.data.length > 0){
        setForm({
          username:res.data[0].username,
          email:res.data[0].email
        });
      }
    });
  },[id]);
  


  const  submitHandler =  async (e)=>{
    e.preventDefault();

        
    try{
      
      await axios.put(`http://localhost:5000/user/update/${id}`,form);
      navigate('/');
    }catch(err){
      console.log(err);
    }
    
  }

  const changeHandler = e=>{
    e.preventDefault();
    setForm({
      ...form,
      [e.target.name]:e.target.value
    });
  }

  return (
    <div className="container p-3">
      <div className="row">
        <div className="col-md-6 mx-auto">
          <form onSubmit={submitHandler}>
            <div className="card">
              <div className="card-header">
                <h3 className="card-title">Edit Users</h3>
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
                  Submit
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
