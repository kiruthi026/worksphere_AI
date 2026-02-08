import React, { useState } from 'react';
import { User, Lock, Eye, EyeOff, CheckSquare, ArrowRight } from 'lucide-react';

interface LoginProps {
    onLogin: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
    const [showPassword, setShowPassword] = useState(false);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            const response = await fetch('http://localhost:5000/api/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ username, password }),
            });

            const data = await response.json();

            if (response.ok) {
                // Success! Store user info if needed and notify parent
                localStorage.setItem('user', JSON.stringify(data.user));
                onLogin();
            } else {
                setError(data.message || 'Invalid credentials');
            }
        } catch (err) {
            setError('Unable to connect to server. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="h-screen w-full bg-[#7C3AED] flex items-center justify-center p-4 sm:p-8 relative overflow-hidden font-sans">
            {/* Background Decorative Blobs */}
            <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vh] bg-purple-400 rounded-full blur-[120px] opacity-30 animate-pulse pointer-events-none"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vh] bg-pink-400 rounded-full blur-[120px] opacity-30 animate-pulse shadow-[0_0_100px_rgba(236,72,153,0.5)] pointer-events-none"></div>
            <div className="absolute top-[20%] right-[10%] w-[10vw] h-[10vh] bg-yellow-400 rounded-full blur-[60px] opacity-20 pointer-events-none"></div>

            <div className="max-w-6xl w-full flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-16 relative z-10">
                {/* Left Section: Branding */}
                <div className="text-white flex flex-col justify-center space-y-6 lg:w-1/2">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-2xl bg-white flex items-center justify-center shadow-lg">
                            <CheckSquare className="text-purple-600" size={22} />
                        </div>
                        <span className="text-xl lg:text-2xl font-bold tracking-tight">WorkSphere</span>
                    </div>

                    <div className="space-y-4">
                        <h1 className="text-3xl sm:text-4xl lg:text-6xl font-extrabold leading-[1.1] tracking-tight">
                            Manage Your Tasks <br />
                            <span className="text-purple-200">Like Never Before</span>
                        </h1>
                        <p className="text-base lg:text-lg text-purple-100/80 max-w-lg leading-relaxed">
                            Organize, prioritize, and complete your tasks with ease.
                            Stay productive and achieve your goals faster than ever.
                        </p>
                    </div>
                </div>

                {/* Right Section: Login Card */}
                <div className="w-full lg:w-[380px] flex-shrink-0">
                    <div className="bg-white/95 backdrop-blur-xl rounded-[1.5rem] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.3)] p-6 space-y-5 border border-white/20">
                        <div className="text-center space-y-1">
                            <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 text-white mb-2 shadow-lg shadow-purple-500/20">
                                <CheckSquare size={20} />
                            </div>
                            <h2 className="text-xl lg:text-2xl font-bold text-gray-900 leading-tight">Welcome Back!</h2>
                            <p className="text-xs text-gray-500 font-medium">Log in to continue managing</p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            {error && (
                                <div className="bg-red-50 border border-red-100 text-red-600 px-4 py-2.5 rounded-xl text-xs font-bold animate-shake">
                                    {error}
                                </div>
                            )}

                            <div className="space-y-1.5">
                                <label className="text-xs font-semibold text-gray-700 ml-1">Username</label>
                                <div className="relative group">
                                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-purple-500 transition-colors" size={16} />
                                    <input
                                        type="text"
                                        required
                                        value={username}
                                        onChange={(e) => setUsername(e.target.value)}
                                        disabled={isLoading}
                                        className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2.5 pl-11 pr-4 focus:outline-none focus:ring-4 focus:ring-purple-500/10 focus:border-purple-500 transition-all text-sm text-gray-900 placeholder:text-gray-400 disabled:opacity-50"
                                        placeholder="Enter your username"
                                    />
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-xs font-semibold text-gray-700 ml-1">Password</label>
                                <div className="relative group">
                                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-purple-500 transition-colors" size={16} />
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        required
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        disabled={isLoading}
                                        className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2.5 pl-11 pr-11 focus:outline-none focus:ring-4 focus:ring-purple-500/10 focus:border-purple-500 transition-all text-sm text-gray-900 placeholder:text-gray-400 disabled:opacity-50"
                                        placeholder="Enter your password"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                                    >
                                        {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                                    </button>
                                </div>
                            </div>

                            <div className="flex items-center justify-between text-xs">
                                <label className="flex items-center gap-2 cursor-pointer group">
                                    <input type="checkbox" className="w-3.5 h-3.5 rounded border-gray-300 text-purple-600 focus:ring-purple-500 transition-all cursor-pointer" />
                                    <span className="text-gray-600 group-hover:text-gray-900 font-medium transition-colors">Remember me</span>
                                </label>
                                <a href="#" className="font-bold text-purple-600 hover:text-purple-700 transition-colors">Forgot Password?</a>
                            </div>

                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white rounded-xl py-3 font-bold text-base shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed disabled:scale-100"
                            >
                                <span>{isLoading ? 'Signing In...' : 'Log In'}</span>
                                {!isLoading && <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />}
                            </button>
                        </form>




                    </div>
                </div>
            </div>

            {/* Bottom Footer */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-purple-200/40 text-[10px] font-semibold tracking-wider pointer-events-none">
                © 2024 WorkSphere. All rights reserved.
            </div>


        </div>
    );
};

export default Login;
