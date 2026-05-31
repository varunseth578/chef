import { useEffect,useState } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";

const ChefDashboard = () => {

  const [profile,setProfile] =
    useState({
      skills:"",
      experience:0,
      price:0,
      location:"",
      bio:""
    });

  useEffect(()=>{

    API.get("/chef/profile")
      .then((res)=>{
        setProfile(res.data);
      });

  },[]);

  const save = async()=>{

    await API.put(
      "/chef/profile",
      profile
    );

    alert(
      "Profile Updated"
    );
  };

  return (
    <>
      <Navbar />

      <div className="max-w-3xl mx-auto mt-10">

        <h1 className="text-3xl font-bold mb-6">
          Chef Profile
        </h1>

        <input
          value={profile.skills}
          className="w-full border p-2 mb-3"
          placeholder="Skills"
          onChange={(e)=>
            setProfile({
              ...profile,
              skills:e.target.value
            })
          }
        />

        <input
          value={profile.experience}
          className="w-full border p-2 mb-3"
          placeholder="Experience"
          onChange={(e)=>
            setProfile({
              ...profile,
              experience:e.target.value
            })
          }
        />

        <input
          value={profile.price}
          className="w-full border p-2 mb-3"
          placeholder="Price"
          onChange={(e)=>
            setProfile({
              ...profile,
              price:e.target.value
            })
          }
        />

        <input
          value={profile.location}
          className="w-full border p-2 mb-3"
          placeholder="Location"
          onChange={(e)=>
            setProfile({
              ...profile,
              location:e.target.value
            })
          }
        />

        <textarea
          value={profile.bio}
          className="w-full border p-2 mb-3"
          onChange={(e)=>
            setProfile({
              ...profile,
              bio:e.target.value
            })
          }
        />

        <button
          onClick={save}
          className="bg-green-500 text-white px-5 py-2"
        >
          Save
        </button>

      </div>
    </>
  );
};

export default ChefDashboard;