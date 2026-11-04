import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, X, Zap, LayoutDashboard, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, profile, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 border border-primary/30">
            <Zap className="h-5 w-5 text-primary" />
          </div>
          <span className="text-xl font-bold tracking-tight text-foreground">
            Code<span className="text-primary">Forge</span>
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <a href="/#career-paths" className="text-sm text-muted-foreground transition-colors hover:text-primary">Career Paths</a>
          <a href="/#programming-languages" className="text-sm text-muted-foreground transition-colors hover:text-primary">Languages</a>
          <Link to="/" className="text-sm text-muted-foreground transition-colors hover:text-primary">Missions</Link>
          <Link to="/" className="text-sm text-muted-foreground transition-colors hover:text-primary">Leaderboard</Link>
          {user && (
            <Link to="/dashboard" className="text-sm text-muted-foreground transition-colors hover:text-primary">Dashboard</Link>
          )}
        </div>

        {/* Auth buttons */}
        <div className="hidden items-center gap-3 md:flex">
          {user ? (
            <>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <div className="w-7 h-7 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center text-xs font-bold text-primary">
                  {(profile?.username || user.email || 'U')[0].toUpperCase()}
                </div>
                <span className="text-primary font-medium">{profile?.username || user.email?.split('@')[0]}</span>
              </div>
              <Button variant="ghost" size="sm" onClick={() => navigate('/dashboard')}
                className="text-muted-foreground hover:text-primary gap-1">
                <LayoutDashboard className="w-3.5 h-3.5" /> Dashboard
              </Button>
              <Button variant="ghost" size="sm" onClick={handleSignOut}
                className="text-muted-foreground hover:text-red-400 gap-1">
                <LogOut className="w-3.5 h-3.5" /> Sign Out
              </Button>
            </>
          ) : (
            <>
              <Button variant="ghost" size="sm" onClick={() => navigate('/login')}
                className="text-muted-foreground hover:text-primary">
                Sign In
              </Button>
              <Button size="sm" onClick={() => navigate('/login')}
                className="bg-primary text-primary-foreground hover:bg-primary/90 glow-cyan">
                Start Free
              </Button>
            </>
          )}
        </div>

        <button className="md:hidden text-foreground" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
          className="border-t border-border/50 bg-background/95 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-4 p-6">
            <a href="/#career-paths" className="text-sm text-muted-foreground">Career Paths</a>
            <a href="/#programming-languages" className="text-sm text-muted-foreground">Languages</a>
            {user && <Link to="/dashboard" className="text-sm text-primary font-medium">Dashboard</Link>}
            {user ? (
              <Button size="sm" variant="ghost" onClick={handleSignOut} className="justify-start text-red-400">Sign Out</Button>
            ) : (
              <Button size="sm" onClick={() => navigate('/login')} className="bg-primary text-primary-foreground mt-2">Start Free</Button>
            )}
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
