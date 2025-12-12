"use client";

import { useProfile } from "../../context/ProfileContext";

export default function Page3() {
  const { profile } = useProfile();

  return (
    <div className="items-center flex flex-col bg-purple-100 min-h-screen">
      <h1 className="text-2xl font-bold mt-10" >Final Profile</h1>
      <div className="bg-white shadow-xl h-80 w-90 mt-5 flex flex-col items-center 
     rounded-xl">
      <p className="mt-30"><b>Name:</b> {profile.name}</p>
      <p><b>Email:</b> {profile.email}</p>
      <p><b>Age:</b> {profile.age}</p>
    </div>
    </div>
  );
}
