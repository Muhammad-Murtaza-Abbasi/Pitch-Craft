import React, { useState } from 'react';
import { FaEnvelope, FaLock, FaEye, FaEyeSlash, FaGoogle, FaGithub, FaFacebook, FaUser, FaLeaf } from 'react-icons/fa';
import { Link, useNavigate } from 'react-router-dom';
import { auth, signInWithEmailAndPassword, doc, getDoc, db } from '../config/firebase'
import '@ant-design/v5-patch-for-react-19';
import { message } from 'antd';

function Login() {
    let navigate = useNavigate()

    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        rememberMe: false
    });

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsLoading(true);
        console.log('Login data:', formData);
        signInWithEmailAndPassword(auth, formData.email, formData.password)
            .then(async (userCredential) => {
                message.success("Login successfully!");
                const user = userCredential.user;
                const docRef = doc(db, "users", user.uid);
                const docSnap = await getDoc(docRef);

                if (docSnap.exists()) {
                    console.log("User data:", docSnap.data());
                } else {
                    console.log("No such document!");
                }
                navigate('/dashboard')
            })
            .catch((error) => {
                console.log(error.message);
                message.error("Login failed. Please check your credentials.");
            })
            .finally(() => {
                setIsLoading(false);
            });
    };

    const infoMsg = () => {
        message.info("Coming Soon...")
    }

    return (
        <div className="min-h-screen flex items-center justify-center px-4 py-8 bg-gradient-to-br from-amber-50 to-green-50">
            <div className="w-full max-w-md">
                {/* Card Container */}
                <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-amber-200 transform hover:shadow-2xl transition-all duration-300">
                    
                    {/* Header with Earthy Gradient */}
                    <div className="bg-gradient-to-r from-amber-500 to-emerald-600 p-8 text-white text-center relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-full opacity-10">
                            <div className="absolute top-4 left-10 text-6xl">🌿</div>
                            <div className="absolute bottom-4 right-12 text-4xl">🍂</div>
                        </div>
                        <div className="relative z-10">
                            <div className="w-20 h-20 mx-auto mb-4 bg-white rounded-full flex items-center justify-center shadow-lg">
                                <FaUser className="text-amber-600 text-3xl" />
                            </div>
                            <h1 className="text-4xl font-bold mb-3">Welcome Back</h1>
                            <p className="opacity-95 text-amber-100 font-medium">Continue your journey with us</p>
                        </div>
                    </div>

                    {/* Form Section */}
                    <div className="p-8 bg-white">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            
                            {/* Email Input */}
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <FaEnvelope className="text-amber-500 group-focus-within:text-emerald-600 transition-colors duration-200" />
                                </div>
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Email Address"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    className="w-full pl-12 pr-4 py-4 border-2 border-amber-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all duration-200 bg-amber-50/50 placeholder-amber-400/70 font-medium"
                                    required
                                />
                                <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-amber-500 to-emerald-600 transition-all duration-300 group-focus-within:w-full"></div>
                            </div>

                            {/* Password Input */}
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <FaLock className="text-amber-500 group-focus-within:text-emerald-600 transition-colors duration-200" />
                                </div>
                                <input
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    placeholder="Password"
                                    value={formData.password}
                                    onChange={handleInputChange}
                                    className="w-full pl-12 pr-12 py-4 border-2 border-amber-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all duration-200 bg-amber-50/50 placeholder-amber-400/70 font-medium"
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute inset-y-0 right-0 pr-4 flex items-center transition-colors duration-200"
                                >
                                    {showPassword ? (
                                        <FaEyeSlash className="text-amber-500 hover:text-amber-700 cursor-pointer" />
                                    ) : (
                                        <FaEye className="text-amber-500 hover:text-amber-700 cursor-pointer" />
                                    )}
                                </button>
                                <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-amber-500 to-emerald-600 transition-all duration-300 group-focus-within:w-full"></div>
                            </div>

                            {/* Remember Me & Forgot Password */}
                            <div className="flex items-center justify-between text-sm">
                                <label className="flex items-center group cursor-pointer">
                                    <input
                                        type="checkbox"
                                        name="rememberMe"
                                        checked={formData.rememberMe}
                                        onChange={handleInputChange}
                                        className="rounded border-amber-300 text-amber-600 focus:ring-amber-500 cursor-pointer transform group-hover:scale-110 transition-transform duration-200"
                                    />
                                    <span className="ml-3 text-amber-700 font-medium group-hover:text-amber-800 transition-colors duration-200">
                                        Remember me
                                    </span>
                                </label>
                                <a href="#" className="text-amber-600 hover:text-amber-800 font-semibold transition-colors duration-200 border-b-2 border-transparent hover:border-amber-600">
                                    Forgot password?
                                </a>
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                disabled={isLoading}
                                className={`w-full bg-gradient-to-r from-amber-500 to-emerald-600 text-white py-4 rounded-xl font-bold hover:from-amber-600 hover:to-emerald-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-2xl relative overflow-hidden group ${
                                    isLoading ? 'opacity-50 cursor-not-allowed' : ''
                                }`}
                            >
                                <span className="relative z-10 flex items-center justify-center">
                                    {isLoading ? (
                                        <>
                                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-3"></div>
                                            Signing In...
                                        </>
                                    ) : (
                                        'Sign In'
                                    )}
                                </span>
                                <div className="absolute inset-0 bg-gradient-to-r from-amber-600 to-emerald-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            </button>
                        </form>

                        {/* Social Login */}
                        <div className="mt-8">
                            <div className="relative">
                                <div className="absolute inset-0 flex items-center">
                                    <div className="w-full border-t border-amber-200"></div>
                                </div>
                                <div className="relative flex justify-center text-sm">
                                
                                </div>
                            </div>

                            <div className="mt-6 grid grid-cols-3 gap-4">
                               
                               
                               
                            </div>
                        </div>

                        {/* Switch to Signup */}
                        <div className="mt-8 text-center pt-6 border-t border-amber-100">
                            <p className="text-amber-700 font-medium">
                                Don't have an account?{' '}
                                <Link 
                                    to='/signup' 
                                    className="text-emerald-600 hover:text-emerald-800 font-bold transition-colors duration-200 border-b-2 border-transparent hover:border-emerald-600"
                                >
                                    Create Account
                                </Link>
                            </p>
                        </div>
                    </div>
                </div>

                {/* Decorative Elements */}
                <div className="text-center mt-8">
                    <div className="flex justify-center space-x-2 text-amber-400">
                        <FaLeaf className="animate-pulse" />
                        <FaLeaf className="animate-pulse delay-75" />
                        <FaLeaf className="animate-pulse delay-150" />
                    </div>
                    <p className="text-amber-600 text-sm mt-2 font-medium">Secure & Private</p>
                </div>
            </div>
        </div>
    );
};

export default Login;