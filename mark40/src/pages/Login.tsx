import { useState, useEffect, useRef } from 'react';
import { Eye, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';

export default function Login() {
  const [state, setState] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [regEmail, setRegEmail] = useState('');
  const [regPass, setRegPass] = useState('');
  const [regConfirm, setRegConfirm] = useState('');
  const [regUsername, setRegUsername] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [shake, setShake] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const { signIn, signUp, resetPassword, user } = useAuth();
  const navigate = useNavigate();

  // Redirect if already logged in
  useEffect(() => {
    if (user) navigate('/dashboard');
  }, [user, navigate]);

  // Matrix background animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const codeStrings = '010101 <>'.split('');
    const fontSize = 14;
    const columns = canvas.width / fontSize;
    const drops = Array(Math.floor(columns)).fill(1);
    const drawMatrix = () => {
      ctx.fillStyle = 'rgba(2, 6, 23, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#22d3ee';
      ctx.font = `${fontSize}px monospace`;
      drops.forEach((y, i) => {
        const text = codeStrings[Math.floor(Math.random() * codeStrings.length)];
        ctx.fillText(text, i * fontSize, y * fontSize);
        if (y * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
      });
    };
    const interval = setInterval(drawMatrix, 50);
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);
    return () => { clearInterval(interval); window.removeEventListener('resize', handleResize); };
  }, []);

  const triggerShake = () => {
    setShake(true);
    setTimeout(() => setShake(false), 400);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) { setErrorMsg('Please fill in all fields.'); triggerShake(); return; }
    setLoading(true);
    setErrorMsg('');
    const { error } = await signIn(email, password);
    setLoading(false);
    if (error) { setErrorMsg(error); triggerShake(); }
    else { setSuccessMsg('Successfully Logged In'); setState('success'); }
  };

  const handleRegister = async () => {
    if (!regUsername) { setPasswordError('Please enter a username.'); triggerShake(); return; }
    if (!regEmail) { setPasswordError('Please enter an email.'); triggerShake(); return; }
    if (regPass.length < 6) { setPasswordError('Password must be at least 6 characters.'); triggerShake(); return; }
    if (regPass !== regConfirm) { setPasswordError('Passwords do not match.'); triggerShake(); return; }
    setLoading(true);
    setPasswordError('');
    const { error } = await signUp(regEmail, regPass, regUsername);
    setLoading(false);
    if (error) { setPasswordError(error); triggerShake(); }
    else { setSuccessMsg('Successfully Created Account'); setState('success'); }
  };

  const handleReset = async () => {
    const resetEmail = (document.getElementById('resetEmail') as HTMLInputElement)?.value;
    if (!resetEmail) { setErrorMsg('Please enter your email.'); return; }
    setLoading(true);
    const { error } = await resetPassword(resetEmail);
    setLoading(false);
    if (error) setErrorMsg(error);
    else { setSuccessMsg('Recovery Link Sent — check your email!'); setState('success'); }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-950 text-slate-100 font-mono overflow-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;600&family=Orbitron:wght@700;900&display=swap');
        .btn-pixel { clip-path: polygon(10% 0, 100% 0, 100% 70%, 90% 100%, 0 100%, 0 30%); transition: 0.2s; }
        .shake { animation: shake 0.4s ease-in-out; }
        @keyframes shake { 0%, 100% { transform: translateX(0); } 25% { transform: translateX(-5px); } 75% { transform: translateX(5px); } }
        .orbitron { font-family: 'Orbitron', sans-serif; }
      `}</style>

      <canvas ref={canvasRef} className="absolute top-0 left-0 z-0 opacity-15" />

      <div className={`w-full max-w-md p-8 rounded-sm relative z-10 bg-slate-900/90 backdrop-blur-xl border border-cyan-400/30 shadow-2xl ${shake ? 'shake' : ''}`}>
        <div className="absolute -top-2 -left-2 w-6 h-6 border-t-2 border-l-2 border-cyan-400" />
        <div className="absolute -bottom-2 -right-2 w-6 h-6 border-b-2 border-r-2 border-cyan-400" />

        {/* ── LOGIN ── */}
        {state === 'login' && (
          <div>
            <h2 className="text-3xl font-black uppercase tracking-tighter leading-none orbitron">LogIn</h2>
            <p className="text-zinc-500 text-xs mb-4 font-mono">Awaiting authentication...</p>

            {errorMsg && <p className="text-red-400 text-xs font-bold uppercase mb-3 border border-red-500/30 bg-red-500/10 px-3 py-2 rounded">{errorMsg}</p>}

            <form onSubmit={handleLogin} className="space-y-4">
              <div className="bg-black/30 border-b-2 border-slate-700 p-2 transition-all focus-within:border-cyan-400 focus-within:bg-cyan-400/5">
                <label className="block text-[10px] text-cyan-400 mb-1 font-bold uppercase tracking-widest">Email</label>
                <input type="email" placeholder="enter your mail" value={email} onChange={(e) => setEmail(e.target.value)}
                  className="bg-transparent outline-none w-full text-sm placeholder:text-zinc-700" />
              </div>
              <div className="bg-black/30 border-b-2 border-slate-700 p-2 relative transition-all focus-within:border-cyan-400 focus-within:bg-cyan-400/5">
                <label className="block text-[10px] text-cyan-400 mb-1 font-bold uppercase tracking-widest">Password</label>
                <input type={showPassword ? 'text' : 'password'} placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)}
                  className="bg-transparent outline-none w-full text-sm" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 bottom-2 text-zinc-600 hover:text-cyan-400">
                  <Eye size={16} />
                </button>
              </div>
              <div className="flex justify-between text-[10px] pt-1">
                <button type="button" onClick={() => { setState('forget'); setErrorMsg(''); }} className="text-zinc-500 hover:text-amber-400 underline uppercase tracking-tighter">
                  Forgot Password?
                </button>
                <button type="button" onClick={() => { setState('register'); setErrorMsg(''); }} className="text-cyan-400 font-bold hover:text-white uppercase">
                  New User [++]
                </button>
              </div>
              <button type="submit" disabled={loading}
                className="w-full btn-pixel bg-cyan-400 text-black font-black py-4 mt-2 uppercase text-xs tracking-widest hover:brightness-110 disabled:opacity-50">
                {loading ? 'Authenticating...' : 'Submit'}
              </button>
            </form>
          </div>
        )}

        {/* ── FORGOT PASSWORD ── */}
        {state === 'forget' && (
          <div>
            <h2 className="text-2xl font-black uppercase tracking-tighter text-amber-500 leading-none orbitron">Reset Password</h2>
            <p className="text-zinc-500 text-xs mb-4 font-mono">Initiating recovery...</p>
            {errorMsg && <p className="text-red-400 text-xs font-bold uppercase mb-3">{errorMsg}</p>}
            <div className="space-y-4">
              <div className="bg-black/30 border-b-2 border-slate-700 p-2">
                <label className="block text-[10px] text-amber-500 mb-1 font-bold uppercase tracking-widest">Recovery Email</label>
                <input id="resetEmail" type="email" placeholder="enter your mail"
                  className="bg-transparent outline-none w-full text-sm placeholder:text-zinc-700" />
              </div>
              <button onClick={handleReset} disabled={loading}
                className="w-full btn-pixel bg-amber-500 text-black font-black py-4 uppercase text-xs tracking-widest disabled:opacity-50">
                {loading ? 'Sending...' : 'Submit'}
              </button>
              <button onClick={() => setState('login')} className="w-full text-[10px] text-zinc-500 uppercase tracking-widest text-center underline">
                Back to Login
              </button>
            </div>
          </div>
        )}

        {/* ── REGISTER ── */}
        {state === 'register' && (
          <div>
            <h2 className="text-2xl font-black uppercase tracking-tighter text-emerald-400 leading-none orbitron">New User</h2>
            <p className="text-zinc-500 text-xs mb-4 font-mono">Initializing profile...</p>
            {passwordError && <p className="text-red-400 text-xs font-bold uppercase mb-3 border border-red-500/30 bg-red-500/10 px-3 py-2 rounded">{passwordError}</p>}
            <div className="space-y-3">
              <div className="bg-black/30 border-b-2 border-slate-700 p-2">
                <label className="block text-[10px] text-emerald-400 mb-1 font-bold uppercase">Username</label>
                <input type="text" placeholder="choose a username" value={regUsername} onChange={(e) => setRegUsername(e.target.value)}
                  className="bg-transparent outline-none w-full text-sm placeholder:text-zinc-700" />
              </div>
              <div className="bg-black/30 border-b-2 border-slate-700 p-2">
                <label className="block text-[10px] text-emerald-400 mb-1 font-bold uppercase">Email</label>
                <input type="email" placeholder="enter your mail" value={regEmail} onChange={(e) => setRegEmail(e.target.value)}
                  className="bg-transparent outline-none w-full text-sm placeholder:text-zinc-700" />
              </div>
              <div className="bg-black/30 border-b-2 border-slate-700 p-2 relative">
                <label className="block text-[10px] text-emerald-400 mb-1 font-bold uppercase">Password</label>
                <input type={showPassword ? 'text' : 'password'} placeholder="••••••••" value={regPass} onChange={(e) => setRegPass(e.target.value)}
                  className="bg-transparent outline-none w-full text-sm" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 bottom-2 text-zinc-600"><Eye size={16} /></button>
              </div>
              <div className="bg-black/30 border-b-2 border-slate-700 p-2 relative">
                <label className="block text-[10px] text-emerald-400 mb-1 font-bold uppercase">Confirm Password</label>
                <input type={showPassword ? 'text' : 'password'} placeholder="••••••••" value={regConfirm} onChange={(e) => setRegConfirm(e.target.value)}
                  className="bg-transparent outline-none w-full text-sm" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 bottom-2 text-zinc-600"><Eye size={16} /></button>
              </div>
              <button onClick={handleRegister} disabled={loading}
                className="w-full btn-pixel bg-emerald-500 text-black font-black py-4 uppercase text-xs tracking-widest mt-1 disabled:opacity-50">
                {loading ? 'Creating Account...' : 'Create Account'}
              </button>
              <button onClick={() => { setState('login'); setPasswordError(''); }} className="w-full text-[10px] text-zinc-500 uppercase font-bold text-center mt-1 underline">
                Already Registered? Login
              </button>
            </div>
          </div>
        )}

        {/* ── SUCCESS ── */}
        {state === 'success' && (
          <div className="text-center py-4">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-cyan-500/10 rounded-full flex items-center justify-center mb-4 border border-cyan-400">
                <CheckCircle className="w-8 h-8 text-cyan-400" />
              </div>
              <h2 className="text-xl font-black mb-1 uppercase tracking-tighter text-cyan-400 orbitron">{successMsg}</h2>
              <p className="text-zinc-500 text-[10px] mb-6 font-mono">Access granted. Profile active.</p>
              <button onClick={() => navigate('/dashboard')}
                className="w-full btn-pixel bg-white text-black py-4 font-black uppercase text-xs tracking-[0.2em] hover:bg-cyan-400 transition-all">
                GO TO DASHBOARD
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
