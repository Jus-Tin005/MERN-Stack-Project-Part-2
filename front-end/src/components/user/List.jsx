import React,{useState,useEffect} from "react";
import { Link } from "react-router-dom";
import axios from "axios";


// Fetch Data
export const List = () => {
  const [user, setUser] = useState([]);

  const [currentPage,setCurrentPage] = useState(1);
  const [totalPage,setTotalPage] = useState(1);
  const limit = 5;

  const [search,setSearch] = useState("");

  const cacheKey = `user_cache_${search}_${currentPage}`;

  useEffect(()=>{
    const cacheData = sessionStorage.getItem(cacheKey);
    if(cacheData){
      const {list,totalPages,currentPage} = JSON.parse(cacheData);
      setUser(list);
      setTotalPage(totalPages);
      setCurrentPage(currentPage);
    }else{
      fetchData(currentPage,search);
    }
  },[currentPage,search]);

  const fetchData = async (page,search)=>{
      await axios.get(`http://localhost:5000/user?page=${page}&limit=${limit}&search=${search}`)
      .then(res=>{
        const {list,totalPages,currentPage} = res.data;
        setUser(list);
        setTotalPage(totalPages);
        setCurrentPage(currentPage);

        // Store Data In Cache
        sessionStorage.setItem(cacheKey,JSON.stringify(res.data));

      })
      .catch(err=>{
        console.log(err);
      });
  }



// Delete Data
 const deleteHandler = (id,e)=>{
    e.preventDefault();
    
    try{

      if(!window.confirm('Are you sure you want to delete this user?')) return;

      axios.delete(`http://localhost:5000/user/delete/${id}`)
      .then(res=>{
        setUser(user.filter(item=>item.id !== id));

        // Remove Cache
        sessionStorage.removeItem(cacheKey);
      })
      .catch(err=>console.log(err));
    }catch(err){
      console.log(err);
    }
 }
  

// Pagination
const handlePageChange = page => {
  if (page >= 1 && page <= totalPage) {
    setCurrentPage(page);
  }
}; 
   
  
 
  return (
    <div className="container">
      <div className="row">
        <div className="col-md-12">
            <div className="d-flex justify-content-between py-3">
              <h3>User Lists</h3>
              <div className="searchContainer">
                <input type="search" placeholder="Search" className="form-control form-control-sm" onChange={e=>setSearch(e.target.value)}/>
              </div>
              <Link to="/user/create">
                <button type="button" className="btn btn-sm btn-primary">
                  Add User
                </button>
              </Link>
            </div>
            <table className="table table-bordered">
              <thead>
                <tr>
                  <th>Id</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {
                  user.map((item,idx)=>(
                    <tr key={idx}>
                      <td>{idx+1}</td>
                      <td>{item.username}</td>
                      <td>{item.email}</td>
                      <td>
                        <Link to={`/user/edit/${item.id}`} className="btn btn-sm btn-info me-2">
                          Edit
                        </Link>
                        <button type="button" className="btn btn-sm btn-danger" onClick={e=>deleteHandler(item.id,e)}>Delete</button>
                        
                      </td>
                    </tr>
                    )
                  )
                }
              </tbody>
            </table>

            {/* Pagination */}
            <nav>
              <ul className="pagination justify-content-center">
                <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
                  <button className="page-link" onClick={() => handlePageChange(currentPage - 1)}>Previous</button>
                </li>
                
                {/* Method-1  */}
                {/* {[...Array(totalPage)].map((_, index) => (
                  <li key={index} className={`page-item ${currentPage === index + 1 ? "active" : ""}`}>
                    <button className="page-link" onClick={() => handlePageChange(index + 1)}>{index + 1}</button>
                  </li>
                ))} */}

                {/* Method-2  */}
                {Array.from({ length: totalPage }, (_, index) => (
                  <li key={index} className={`page-item ${currentPage === index + 1 ? "active" : ""}`}>
                    <button className="page-link" onClick={() => handlePageChange(index + 1)}>{index + 1}</button>
                  </li>
                ))}

                <li className={`page-item ${currentPage === totalPage ? "disabled" : ""}`}>
                  <button className="page-link" onClick={() => handlePageChange(currentPage + 1)}>Next</button>
                </li>
              </ul>
            </nav>
            {/* Pagination */}
        </div>
      </div>
    </div>
  );
};
