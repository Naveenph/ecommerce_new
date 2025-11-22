import React, { useState, useEffect } from 'react';
import './Auth.css';
import { supabase } from '../lib/supabase';
import { useNavigate, useLocation } from 'react-router-dom';
import { toast } from 'sonner';

const Auth = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const isLogin = location.pathname === '/login';

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [fullName, setFullName] = useState('');
    const [phone, setPhone] = useState('');
    const [loading, setLoading] = useState(false);

    // Reset form when switching modes
    useEffect(() => {
        setEmail('');
        setPassword('');
        setFullName('');
        setPhone('');
    }, [location.pathname]);

    const handleAuth = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            if (isLogin) {
                const { error } = await supabase.auth.signInWithPassword({
                    email,
                    password,
                });
                if (error) throw error;
                toast.success('Logged in successfully!');
                navigate('/');
            } else {
                const { error } = await supabase.auth.signUp({
                    email,
                    password,
                    options: {
                        data: {
                            full_name: fullName,
                            phone: phone,
                        },
                    },
                });
                if (error) throw error;
                toast.success('Registration successful! Please check your email.');
            }
        } catch (error: any) {
            toast.error(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <div className="square">
                <i style={{ '--clr': '#00ff0a' } as React.CSSProperties}></i>
                <i style={{ '--clr': '#ff0057' } as React.CSSProperties}></i>
                <i style={{ '--clr': '#fffd44' } as React.CSSProperties}></i>
                <div className="login">
                    <h2>{isLogin ? 'Login' : 'Register'}</h2>
                    <form onSubmit={handleAuth} style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        {!isLogin && (
                            <>
                                <div className="inputBx">
                                    <input
                                        type="text"
                                        placeholder="Full Name"
                                        value={fullName}
                                        onChange={(e) => setFullName(e.target.value)}
                                        required
                                    />
                                </div>
                                <div className="inputBx">
                                    <input
                                        type="tel"
                                        placeholder="Phone Number"
                                        value={phone}
                                        onChange={(e) => setPhone(e.target.value)}
                                        required
                                    />
                                </div>
                            </>
                        )}
                        <div className="inputBx">
                            <input
                                type="email"
                                placeholder="Email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                        <div className="inputBx">
                            <input
                                type="password"
                                placeholder="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>
                        <div className="inputBx">
                            <input type="submit" value={loading ? 'Processing...' : (isLogin ? 'Sign in' : 'Register')} disabled={loading} />
                        </div>
                    </form>
                    <div className="links">
                        <button type="button" onClick={() => console.log("Forgot password clicked")}>Forget Password</button>
                        <button type="button" onClick={() => navigate(isLogin ? '/register' : '/login')}>
                            {isLogin ? 'Register' : 'Login'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Auth;
