import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [input, setInput] = useState({ name: "", email: "", password: "" });
  const nav = useNavigate();

  const submit = async () => {
    await axios.post("http://localhost:5000/api/register", input);
    alert("Registered!");
    nav("/");
  };

  return (
    <div className="p-10">
      <input placeholder="Name" className="border p-2" onChange={(e)=>setInput({...input,name:e.target.value})}/>
      <input placeholder="Email" className="border p-2" onChange={(e)=>setInput({...input,email:e.target.value})}/>
      <input placeholder="Password" className="border p-2" onChange={(e)=>setInput({...input,password:e.target.value})}/>
      <button className="bg-blue-500 text-white p-2" onClick={submit}>Register</button>
    </div>
  );
}
