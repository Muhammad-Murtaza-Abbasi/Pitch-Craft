import { useState } from 'react';
import { FaUser, FaEnvelope, FaLock, FaEye, FaEyeSlash, FaGoogle, FaGithub, FaFacebook, FaLeaf, FaSeedling } from 'react-icons/fa';
import { MdPassword } from 'react-icons/md';
import { Link } from 'react-router-dom';
import { auth, createUserWithEmailAndPassword, collection, addDoc, setDoc, doc, db } from "../config/firebase";
import '@ant-design/v5-patch-for-react-19';
import { message } from 'antd';

function Signup() {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        confirmPassword: '',
        agreeToTerms: false
    });

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        
        if (!formData.username || !formData.email || !formData.password || !formData.confirmPassword || !formData.agreeToTerms) {
            message.info("Please fill all fields and agree to terms!");
            setIsLoading(false);
            return;
        }
        
        if (formData.password !== formData.confirmPassword) {
            message.error("Passwords don't match!");
            setIsLoading(false);
            return;
        }
        
        console.log('Signup data:', formData);
        try {
            const userCredential = await createUserWithEmailAndPassword(auth, formData.email, formData.password)
            const user = userCredential.user;
            console.log(user);
            const userData = {
                ...formData,
                uid: user.uid,
                createdAt: new Date().toISOString()
            }
            message.success("Account created successfully!");
            await setDoc(doc(db, "users", user.uid), userData);
            setFormData({
                email: "",
                password: "",
                username: "",
                confirmPassword: "",
                agreeToTerms: false,
            });

        } catch (err) {
            message.error(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    const infoMsg = () => {
        message.info("Coming Soon...")
    }

    return (
        <div className="min-h-screen flex items-center justify-center px-4 py-8 bg-gradient-to-br from-amber-50 to-emerald-50">
            <div className="w-full max-w-md">
                {/* Card Container */}
                <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-amber-200 transform hover:shadow-2xl transition-all duration-300">
                    
                    {/* Header with Earthy Gradient */}
                    <div className="bg-gradient-to-r from-amber-500 to-emerald-600 p-8 text-white text-center relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-full opacity-10">
                            <div className="absolute top-4 left-8 text-5xl">🌱</div>
                            <div className="absolute bottom-6 right-10 text-4xl">🍃</div>
                            <div className="absolute top-12 right-16 text-3xl">✨</div>
                        </div>
                        <div className="relative z-10">
                            <div className="w-20 h-20 mx-auto mb-4 bg-white rounded-full flex items-center justify-center shadow-lg">
                                <FaSeedling className="text-emerald-600 text-3xl" />
                            </div>
                            <h1 className="text-4xl font-bold mb-3">Start Your Journey</h1>
                            <p className="opacity-95 text-amber-100 font-medium">Create your account and grow with us</p>
                        </div>
                    </div>

                    {/* Form Section */}
                    <div className="p-8 bg-white">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            
                            {/* Username Input */}
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <FaUser className="text-amber-500 group-focus-within:text-emerald-600 transition-colors duration-200" />
                                </div>
                                <input
                                    type="text"
                                    name="username"
                                    placeholder="Choose a username"
                                    value={formData.username}
                                    onChange={handleInputChange}
                                    className="w-full pl-12 pr-4 py-4 border-2 border-amber-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all duration-200 bg-amber-50/50 placeholder-amber-400/70 font-medium"
                                    required
                                />
                                <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-amber-500 to-emerald-600 transition-all duration-300 group-focus-within:w-full"></div>
                            </div>

                            {/* Email Input */}
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <FaEnvelope className="text-amber-500 group-focus-within:text-emerald-600 transition-colors duration-200" />
                                </div>
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Your email address"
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
                                    placeholder="Create password"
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

                            {/* Confirm Password Input */}
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <MdPassword className="text-amber-500 group-focus-within:text-emerald-600 text-xl transition-colors duration-200" />
                                </div>
                                <input
                                    type={showConfirmPassword ? "text" : "password"}
                                    name="confirmPassword"
                                    placeholder="Confirm your password"
                                    value={formData.confirmPassword}
                                    onChange={handleInputChange}
                                    className="w-full pl-12 pr-12 py-4 border-2 border-amber-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all duration-200 bg-amber-50/50 placeholder-amber-400/70 font-medium"
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    className="absolute inset-y-0 right-0 pr-4 flex items-center transition-colors duration-200"
                                >
                                    {showConfirmPassword ? (
                                        <FaEyeSlash className="text-amber-500 hover:text-amber-700 cursor-pointer" />
                                    ) : (
                                        <FaEye className="text-amber-500 hover:text-amber-700 cursor-pointer" />
                                    )}
                                </button>
                                <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-amber-500 to-emerald-600 transition-all duration-300 group-focus-within:w-full"></div>
                            </div>

                            {/* Terms and Conditions */}
                            <label className="flex items-center text-sm group cursor-pointer">
                                <input
                                    type="checkbox"
                                    name="agreeToTerms"
                                    checked={formData.agreeToTerms}
                                    onChange={handleInputChange}
                                    className="rounded border-amber-300 text-amber-600 focus:ring-amber-500 cursor-pointer transform group-hover:scale-110 transition-transform duration-200"
                                    required
                                />
                                <span className="ml-3 text-amber-700 font-medium group-hover:text-amber-800 transition-colors duration-200">
                                    I agree to the{' '}
                                    <a href="#" className="text-emerald-600 hover:text-emerald-800 font-semibold border-b-2 border-transparent hover:border-emerald-600 transition-all duration-200">
                                        Terms and Conditions
                                    </a>
                                </span>
                            </label>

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
                                            Creating Account...
                                        </>
                                    ) : (
                                        <>
                                            <FaSeedling className="mr-3 text-lg" />
                                            Grow With Us
                                        </>
                                    )}
                                </span>
                                <div className="absolute inset-0 bg-gradient-to-r from-amber-600 to-emerald-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            </button>
                        </form>

                        {/* Social Signup */}
                        <div className="mt-8">
                            <div className="relative">
                                <div className="absolute inset-0 flex items-center">
                                    <div className="w-full border-t border-amber-200"></div>
                                </div>
                                <div className="relative flex justify-center text-sm">
                                    <span className="px-4 bg-white text-amber-600 font-medium">Or plant your roots with</span>
                                </div>
                            </div>

                            <div className="mt-6 grid grid-cols-3 gap-4">
                                <button 
                                    onClick={infoMsg} 
                                    className="cursor-pointer w-full inline-flex justify-center py-4 px-4 border-2 border-amber-200 rounded-xl shadow-sm bg-white text-sm font-medium text-amber-700 hover:bg-amber-50 hover:border-amber-300 transform hover:scale-105 transition-all duration-200 group"
                                >
                                    <FaGoogle className="text-red-400 group-hover:text-red-500 text-xl transition-colors duration-200" />
                                </button>
                                <button 
                                    onClick={infoMsg} 
                                    className="cursor-pointer w-full inline-flex justify-center py-4 px-4 border-2 border-amber-200 rounded-xl shadow-sm bg-white text-sm font-medium text-amber-700 hover:bg-amber-50 hover:border-amber-300 transform hover:scale-105 transition-all duration-200 group"
                                >
                                    <FaGithub className="text-gray-700 group-hover:text-gray-900 text-xl transition-colors duration-200" />
                                </button>
                                <button 
                                    onClick={infoMsg} 
                                    className="cursor-pointer w-full inline-flex justify-center py-4 px-4 border-2 border-amber-200 rounded-xl shadow-sm bg-white text-sm font-medium text-amber-700 hover:bg-amber-50 hover:border-amber-300 transform hover:scale-105 transition-all duration-200 group"
                                >
                                    <FaFacebook className="text-blue-500 group-hover:text-blue-600 text-xl transition-colors duration-200" />
                                </button>
                            </div>
                        </div>

                        {/* Switch to Login */}
                        <div className="mt-8 text-center pt-6 border-t border-amber-100">
                            <p className="text-amber-700 font-medium">
                                Already part of our garden?{' '}
                                <Link 
                                    to='/login' 
                                    className="text-emerald-600 hover:text-emerald-800 font-bold transition-colors duration-200 border-b-2 border-transparent hover:border-emerald-600"
                                >
                                    Sign In Here
                                </Link>
                            </p>
                        </div>
                    </div>
                </div>

                {/* Decorative Elements */}
                <div className="text-center mt-8">
                    <div className="flex justify-center space-x-3 text-amber-400">
                        <FaLeaf className="animate-bounce" />
                        <FaSeedling className="animate-pulse" />
                        <FaLeaf className="animate-bounce delay-75" />
                    </div>
                    <p className="text-amber-600 text-sm mt-2 font-medium">Your journey begins here</p>
                </div>
            </div>
        </div>
    );
};

export default Signup;