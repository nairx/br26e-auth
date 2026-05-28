import React, { useState } from "react";
import { jwtDecode } from "jwt-decode";
import { GoogleLogin } from "@react-oauth/google";
export default function App() {
  const [user, setUser] = useState({});
  const onSuccess = (credentialResponse) => {
    const res = jwtDecode(credentialResponse.credential);
    setUser(res);
  };
  return (
    <div>
      <GoogleLogin onSuccess={onSuccess} onError={(err) => console.log(err)} />
    <hr />
    <img src={user.picture} />
    {user.name}
    {user.email}
    <p>
      <button onClick={()=>setUser({})}>Logout</button>
    </p>
    </div>
  );
}
