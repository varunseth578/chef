import { useEffect,useState } from "react";
import API from "../api/axios";
import ChefCard from "../components/ChefCard";
import Navbar from "../components/Navbar";

const CustomerDashboard = () => {

  const [chefs,setChefs] =
    useState([]);

  useEffect(()=>{

    API.get("/chef/all")
      .then((res)=>{
        setChefs(res.data);
      });

  },[]);

  return (
    <>
      <Navbar />

      <div className="p-6">

        <h1 className="text-3xl font-bold mb-5">
          Available Chefs
        </h1>

        <div className="grid md:grid-cols-3 gap-5">

          {chefs.map((chef)=>(
            <ChefCard
              key={chef._id}
              chef={chef}
            />
          ))}

        </div>

      </div>
    </>
  );
};

export default CustomerDashboard;