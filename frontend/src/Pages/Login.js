import React,{useState} from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

 const Login = () => {

  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [Message,setMessage] = useState('');

  const handleLogin = async (e) =>{
    e.preventDefault();

try{
    const res1 = await axios.post('http://localhost:5000/login1',
        {username : username,
         password : password});
    if (res1.data.success) 
        navigate('/student');
    else
        setMessage(res1.data.message);


    const res2 = await axios.post('http://localhost:5000/login2',{
        username : username,
        password : password});
    if(res2.data.success)
        navigate('/instructor');
    else 
        setMessage(res2.data.message);


    const res3 = await axios.post("http://localhost:5000/login3",{
        username : username,
        password : password});
    if(res3.data.success)
        navigate('/staff');
    else
        setMessage(res3.data.message);
}catch(err){
    console.log(err);
}
}


    return(
<div className="login-container flex flex-col items-center justify-center min-h-screen text-white px-4">

  <p className="text-lg mb-6 font-semibold text-center">
    Enter your username and password to login!
  </p>

  <form 
    className="w-full max-w-sm bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-lg"
    onSubmit={handleLogin}
  >

    {/* Username */}
    <div className="relative mb-6">
        <input
        type="text"
        required
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        className="w-80 px-4 pt-5 pb-2 border border-gray-300 rounded-lg bg-white/20 text-white placeholder-transparent focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition"
        placeholder="Username"
        />
      <label className="absolute left-4 top-2 text-gray-200 text-sm transition-all peer-placeholder-shown:top-5 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:text-gray-200 peer-focus:text-sm">
        Username
      </label>
    </div>

    {/* Password */}
    <div className="relative mb-6">
        <input
        type="password"
        required
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="w-80 px-4 pt-5 pb-2 border border-gray-300 rounded-lg bg-white/20 text-white placeholder-transparent focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition"
        placeholder="Password"
        />
      <label className="absolute left-4 top-2 text-gray-200 text-sm transition-all peer-placeholder-shown:top-5 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:text-gray-200 peer-focus:text-sm">
        Password
      </label>
    </div>

    {/* Submit Button */}
    <button
      type="submit"
      className="w-full bg-blue-500 text-white font-semibold py-3 rounded-lg shadow hover:bg-blue-600 transition"
    >
      Login
    </button>

    {/* Message */}
    {Message && (
      <h5 className="mt-4 text-center text-red-400">{Message}</h5>
    )}
  </form>
</div>

        
    );
}
export default Login