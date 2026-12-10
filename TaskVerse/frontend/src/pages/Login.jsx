import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { ShieldAlertIcon } from 'lucide-react';
import RippleDistortion from '../components/RippleDistortion';

const Login = () => {
    const { loginWithUsername } = useAuth();
    const navigate = useNavigate();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [isSignUp, setIsSignUp] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [errorMsg, setErrorMsg] = useState('');

    const handleLogin = async (e) => {
        e.preventDefault();
        setErrorMsg('');
        if (!username.trim() || !password.trim()) return;

        const mode = isSignUp ? 'signup' : 'signin';
        console.log(`Sending Auth Request: mode=${mode}, user=${username}`);

        setIsLoading(true);
        const result = await loginWithUsername(username, password, mode);
        setIsLoading(false);

        if (result.success) {
            navigate('/dashboard');
        } else {
            setErrorMsg(result.message);
        }
    };

    const { loginWithGoogle } = useAuth();
    const handleGoogleSuccess = async (credentialResponse) => {
        setIsLoading(true);
        const result = await loginWithGoogle(credentialResponse);
        setIsLoading(false);
        if (result.success) {
            navigate('/dashboard');
        } else {
            setErrorMsg(result.message);
        }
    };

    return (
        <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-white p-4 transition-colors duration-300 dark:bg-black sm:p-8">
            <div className="absolute inset-0 z-0 pointer-events-none">
                <RippleDistortion
                    src="https://images.unsplash.com/photo-1782977389500-dd7adad33ebe?q=80&w=3416&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                    brushSize={80}
                    strength={0.15}
                    swirl={1}
                    rings={4}
                    grayscale
                    tint="#4a375c"
                    highlightColor="#6b2e2e"
                    quality="low"
                />
            </div>

            <div className="z-10 w-full max-w-md animate-slide-up">
                <div className="glass-panel relative flex flex-col items-center overflow-hidden rounded-3xl border-black/5 bg-white/90 p-6 shadow-2xl backdrop-blur-3xl dark:border-white/10 dark:bg-black/50 sm:p-10">

                    <div className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-blue-600 font-outfit text-xl font-black text-white shadow-lg shadow-blue-500/20">T</div>
                    <h1 className="text-center font-outfit text-4xl font-black tracking-tight text-black dark:text-white">TaskVerse</h1>
                    <p className="mb-8 mt-2 text-center text-base font-medium text-gray-500 dark:text-gray-400">
                        {isSignUp ? 'Create a unique identity in the matrix.' : 'Login to your operational hub.'}
                    </p>

                    {errorMsg && (
                        <div className="w-full mb-8 p-6 rounded-[2rem] bg-red-500/10 border border-red-500/20 flex flex-col gap-2 animate-shake">
                            <div className="flex items-center gap-3">
                                <ShieldAlertIcon className="w-5 h-5 text-red-500 shrink-0" />
                                <p className="text-red-600 dark:text-red-400 font-black text-[10px] uppercase tracking-widest leading-tight">Protocol Error</p>
                            </div>
                            <p className="text-red-600/70 dark:text-red-400/70 font-bold text-xs ml-8">
                                {errorMsg === 'Identity not found in the matrix'
                                    ? "This name hasn't been recorded. Please use 'Create Account' toggle below."
                                    : errorMsg}
                            </p>
                        </div>
                    )}

                    <form onSubmit={handleLogin} className="w-full space-y-7">
                        <div className="space-y-5">
                            <div className="space-y-2">
                                <label htmlFor="username" className="block text-sm font-bold text-gray-700 dark:text-gray-300">Username</label>
                                <input
                                    id="username"
                                    type="text"
                                    required
                                    value={username}
                                    onChange={e => setUsername(e.target.value)}
                                    className="ui-focus w-full rounded-xl border border-black/10 bg-black/[0.03] px-4 py-3.5 font-semibold text-black placeholder:text-gray-400 dark:border-white/10 dark:bg-white/5 dark:text-white"
                                    placeholder="Enter your username"
                                />
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="password" className="block text-sm font-bold text-gray-700 dark:text-gray-300">Password</label>
                                <input
                                    id="password"
                                    type="password"
                                    required
                                    value={password}
                                    onChange={e => setPassword(e.target.value)}
                                    className="ui-focus w-full rounded-xl border border-black/10 bg-black/[0.03] px-4 py-3.5 font-semibold text-black placeholder:text-gray-400 dark:border-white/10 dark:bg-white/5 dark:text-white"
                                    placeholder="Enter your password"
                                />
                            </div>
                        </div>

                        <div className="space-y-4">
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="ui-focus h-12 w-full rounded-xl bg-blue-600 text-sm font-bold text-white shadow-lg shadow-blue-500/20 transition-colors hover:bg-blue-700 disabled:opacity-50"
                            >
                                {isLoading ? 'Processing Protocol...' : isSignUp ? 'Create Identity' : 'Initiate Session'}
                            </button>

                            <button
                                type="button"
                                onClick={() => {
                                    setIsSignUp(!isSignUp);
                                    setErrorMsg('');
                                }}
                                className="ui-focus w-full rounded-lg py-2 text-sm font-semibold text-gray-500 transition-colors hover:text-black dark:text-gray-400 dark:hover:text-white"
                            >
                                {isSignUp ? 'Already registered? Login here' : 'New User? Create Account'}
                            </button>
                        </div>

                        <div className="relative flex w-full items-center justify-center py-2">
                            <div className="absolute inset-0 flex items-center">
                                <span className="w-full border-t border-black/5 dark:border-white/5"></span>
                            </div>
                            <span className="relative bg-white px-4 text-xs font-semibold text-gray-400 dark:bg-[#121212]">or</span>
                        </div>

                        <div className="w-full flex flex-col items-center gap-6">
                            <button
                                type="button"
                                onClick={() => setErrorMsg('System Alert: Google Authentication will be available in the next deployment cycle.')}
                                className="ui-focus flex h-12 w-full items-center justify-center gap-3 rounded-xl border border-black/10 bg-white font-semibold transition-colors hover:bg-gray-50 dark:border-white/20 dark:bg-black dark:hover:bg-white/5"
                            >
                                <svg className="w-5 h-5" viewBox="0 0 24 24">
                                    <path
                                        fill="#4285F4"
                                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                                    />
                                    <path
                                        fill="#34A853"
                                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                                    />
                                    <path
                                        fill="#FBBC05"
                                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
                                    />
                                    <path
                                        fill="#EA4335"
                                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.17-4.53z"
                                    />
                                </svg>
                                <span className="text-sm font-bold text-gray-700 dark:text-gray-300">Continue with Google</span>
                            </button>
                        </div>
                    </form>
                </div>

                <div className="mt-6 text-center">
                    <p className="text-xs font-semibold text-white/60">Secure access to your workspace</p>
                </div>
            </div>
        </div>
    );
};

export default Login;
