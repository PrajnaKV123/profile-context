"use client";

import { useProfile } from "../../context/ProfileContext";
import { useRouter } from "next/navigation";

export default function Page2() {
  const { profile, setProfile } = useProfile();
  const router = useRouter();

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  return (
    <div className="items-center flex flex-col bg-purple-100 min-h-screen">
      <h1 className="text-2xl font-bold mt-10 ">Review & Edit Profile</h1>

     <div className="bg-white shadow-xl h-100 w-100 mt-5 flex flex-col items-center 
     rounded-xl">
      <input className="border-1 h-10 w-70 pl-3 mt-20"name="name" value={profile.name} onChange={handleChange} />
      <input className="border-1 h-10 w-70 pl-3 mt-3"name="email" value={profile.email} onChange={handleChange} />
      <input className="border-1 h-10 w-70 pl-3 mt-3"name="age" value={profile.age} onChange={handleChange} />

      <button className="b-1 h-10 mt-5 rounded-xl bg-green-500 w-30"onClick={() => router.push("/")}>← Back</button>
      <button className="b-1 h-10 mt-5 rounded-xl bg-green-500 w-30"onClick={() => router.push("/final")}>Next →</button>
    </div>
    </div>
  );
}
