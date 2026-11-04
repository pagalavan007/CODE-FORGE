import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';
import { supabase, UserProgress } from '@/lib/supabase';
import { LogOut, Zap, Trophy, Star, Lock, CheckCircle, Circle, ChevronDown, ChevronUp, GitBranch } from 'lucide-react';

const PYTHON_LEVELS = [
  { level: 1, name: 'Python Basics',      xpMax: 600,  minPass: 550,  color: '#22d3ee' },
  { level: 2, name: 'Junior Developer',   xpMax: 750,  minPass: 650,  color: '#f59e0b' },
  { level: 3, name: 'Industry Developer', xpMax: 1000, minPass: 850,  color: '#3b82f6' },
  { level: 4, name: 'Senior Developer',   xpMax: 1250, minPass: 1050, color: '#f43f5e' },
  { level: 5, name: 'Capstone',           xpMax: 2000, minPass: 1700, color: '#eab308' },
  { level: 6, name: 'Industry Projects',  xpMax: 3000, minPass: 2500, color: '#8b5cf6' },
  { level: 8, name: 'AI Challenge',       xpMax: 1000, minPass: 700,  color: '#a855f7', isAI: true },
];

const C_LEVELS = [
  { level: 1, name: 'C Foundations',      xpMax: 640,  minPass: 550,  color: '#14b8a6' },
  { level: 2, name: 'C Intermediate',     xpMax: 800,  minPass: 680,  color: '#8b5cf6' },
  { level: 3, name: 'C Advanced',         xpMax: 960,  minPass: 820,  color: '#f97316' },
  { level: 4, name: 'C Systems',          xpMax: 1100, minPass: 940,  color: '#ef4444' },
  { level: 5, name: 'C Memory & Ptrs',    xpMax: 1300, minPass: 1100, color: '#f59e0b' },
  { level: 6, name: 'Industry Projects',  xpMax: 3000, minPass: 2500, color: '#3b82f6' },
  { level: 8, name: 'AI Challenge',       xpMax: 1000, minPass: 700,  color: '#a855f7', isAI: true },
];

const FRONTEND_LEVELS = [
  { level: 1, name: 'Structure & Style',          xpMax: 400, minPass: 350, color: '#f472b6' },
  { level: 2, name: 'Dynamic UI',                 xpMax: 500, minPass: 450, color: '#a78bfa' },
  { level: 3, name: 'Architecture & Performance', xpMax: 700, minPass: 650, color: '#fb923c' },
];

type PathType = 'python' | 'c' | 'frontend';

export default function Dashboard() {
  const { user, profile, session, signOut, loading } = useAuth();
  const navigate = useNavigate();
  const [progress, setProgress] = useState<UserProgress[]>([]);
  const [activeTab, setActiveTab] = useState<PathType>('python');
  const [expandedLevel, setExpandedLevel] = useState<number | null>(null);

  useEffect(() => {
    if (!loading && !user) navigate('/login');
  }, [user, loading, navigate]);

  useEffect(() => {
    if (user) fetchProgress();
  }, [user]);

  async function fetchProgress() {
    const { data } = await supabase
      .from('user_progress')
      .select('*')
      .eq('user_id', user!.id)
      .order('level', { ascending: true })
      .order('mission', { ascending: true });
    if (data) setProgress(data);
  }

  async function handleSignOut() {
    await signOut();
    navigate('/');
  }

  // A level is "completed" if the level-summary row (mission=0) exists with completed=true
  // Get highest level the user has ANY progress in, per path
  function getHighestLevelReached(path: PathType): number {
    const rows = progress.filter(p => p.path === path && p.mission > 0);
    if (rows.length === 0) return 0;
    return Math.max(...rows.map(p => p.level));
  }

  function isLevelCompleted(path: PathType, level: number) {
    // Explicitly completed: level summary row exists with completed=true
    if (progress.some(p => p.path === path && p.level === level && p.mission === 0 && p.completed)) return true;
    // Implicitly completed: user has started a higher level in this path
    return getHighestLevelReached(path) > level;
  }

  // Level has been started if user has any mission rows for it
  function isLevelStarted(path: PathType, level: number) {
    return progress.some(p => p.path === path && p.level === level && p.mission > 0);
  }

  function isLevelUnlocked(path: PathType, level: number) {
    if (level === 1) return true;
    // Level 8 unlocks after level 6 is completed (or started)
    if (level === 8) return isLevelCompleted(path, 6) || isLevelStarted(path, 6) || isLevelStarted(path, 8);
    // Unlocked if previous level passed OR user already has missions recorded here
    return isLevelCompleted(path, level - 1) || isLevelStarted(path, level);
  }

  // Get all individual missions for a level
  function getLevelMissions(path: PathType, level: number) {
    return progress
      .filter(p => p.path === path && p.level === level && p.mission > 0)
      .sort((a, b) => a.mission - b.mission);
  }

  function handleLevelClick(path: PathType, level: number, unlocked: boolean) {
    if (!unlocked) return;
    const uid   = user?.id || '';
    const token = session?.access_token || '';
    const allLevels = path === 'python' ? PYTHON_LEVELS : path === 'c' ? C_LEVELS : FRONTEND_LEVELS;
    // Resume at highest unlocked level
    const resumeLevel = allLevels.reduce((highest, lvl) => {
      if (isLevelStarted(path, lvl.level)) return lvl.level;
      if (isLevelUnlocked(path, lvl.level) && !isLevelCompleted(path, lvl.level)) return lvl.level;
      return highest;
    }, 1);
    // Level 8 — AI Challenge pages
    if (path === 'python' && level === 8) {
      window.location.href = `/python-level8.html?uid=${uid}&token=${token}&path=python`;
      return;
    }
    if (path === 'c' && level === 8) {
      window.location.href = `/c-level8.html?uid=${uid}&token=${token}&path=c`;
      return;
    }
    // Level 6 routes to separate project submission pages
    if (path === 'c' && resumeLevel === 6) {
      window.location.href = `/c-level6.html?uid=${uid}&token=${token}&path=c&startLevel=6`;
      return;
    }
    if (path === 'python' && resumeLevel === 6) {
      window.location.href = `/python-level6.html?uid=${uid}&token=${token}&path=python&startLevel=6`;
      return;
    }
    const base =
      path === 'c'        ? '/c-missions.html' :
      path === 'python'   ? '/python-missions.html' :
                            '/frontend-missions.html';
    window.location.href = `${base}?uid=${uid}&token=${token}&path=${path}&startLevel=${resumeLevel}`;
  }

  // How many missions per level for each path
  const MISSIONS_PER_LEVEL = 5;

  // Get actual missions completed in a specific level (from DB rows)
  function getActualMissionsInLevel(path: PathType, level: number): number {
    return progress.filter(p => p.path === path && p.level === level && p.mission > 0).length;
  }

  // Get actual XP earned in a specific level (from DB rows, mission > 0 only)
  function getActualXPInLevel(path: PathType, level: number): number {
    const rows = progress.filter(p => p.path === path && p.level === level && p.mission > 0);
    if (rows.length > 0) return rows.reduce((sum, p) => sum + p.xp_earned, 0);
    // fallback: level summary row
    const summary = progress.find(p => p.path === path && p.level === level && p.mission === 0);
    return summary?.xp_earned || 0;
  }

  // For a COMPLETED level (user has moved past it), show full xpMax
  // For the CURRENT level (highest), show actual XP saved
  function getDisplayXP(path: PathType, level: number): number {
    const highest = getHighestLevelReached(path);
    if (highest === 0) return 0;
    if (level < highest) {
      // This level is implicitly 100% done — return its xpMax
      const allLvls = path === 'python' ? PYTHON_LEVELS : path === 'c' ? C_LEVELS : FRONTEND_LEVELS;
      const meta = allLvls.find(l => l.level === level);
      return meta?.xpMax || 0;
    }
    return getActualXPInLevel(path, level);
  }

  // For a completed level, show MISSIONS_PER_LEVEL; for current, show actual count
  function getDisplayMissions(path: PathType, level: number): number {
    const highest = getHighestLevelReached(path);
    if (level < highest) return MISSIONS_PER_LEVEL;
    return getActualMissionsInLevel(path, level);
  }

  // Returns XP to display for a level card
  function getLevelXP(path: PathType, level: number) {
    return getDisplayXP(path, level);
  }

  // Total XP across all paths: sum of completed level xpMax + current level actual XP
  const allPathsList: PathType[] = ['python', 'c', 'frontend'];
  const totalXP = allPathsList.reduce((sum, path) => {
    const highest = getHighestLevelReached(path);
    if (highest === 0) return sum;
    const allLvls = path === 'python' ? PYTHON_LEVELS : path === 'c' ? C_LEVELS : FRONTEND_LEVELS;
    // Sum xpMax for all completed levels
    const completedXP = allLvls
      .filter(l => l.level < highest)
      .reduce((s, l) => s + l.xpMax, 0);
    // Add actual XP for current (highest) level
    const currentXP = getActualXPInLevel(path, highest);
    return sum + completedXP + currentXP;
  }, 0);

  // Total missions: (completedLevels * 5) + missions in current level
  const totalMissions = allPathsList.reduce((sum, path) => {
    const highest = getHighestLevelReached(path);
    if (highest === 0) return sum;
    const completedCount = (highest - 1) * MISSIONS_PER_LEVEL;
    const currentCount = getActualMissionsInLevel(path, highest);
    return sum + completedCount + currentCount;
  }, 0);

  // Total completed levels across all paths
  const allLevelsList = [
    ...PYTHON_LEVELS.map(l => ({ path: 'python' as PathType, level: l.level })),
    ...C_LEVELS.map(l => ({ path: 'c' as PathType, level: l.level })),
    ...FRONTEND_LEVELS.map(l => ({ path: 'frontend' as PathType, level: l.level })),
  ];
  const completedLevels = allLevelsList.filter(({ path, level }) =>
    isLevelCompleted(path, level)
  ).length;

  const levels =
    activeTab === 'python'   ? PYTHON_LEVELS   :
    activeTab === 'c'        ? C_LEVELS        :
                               FRONTEND_LEVELS;

  const tabs: { id: PathType | 'java'; label: string; disabled: boolean }[] = [
    { id: 'python',   label: '🐍 Python',     disabled: false },
    { id: 'c',        label: '⚙️ C Language', disabled: false },
    { id: 'frontend', label: '🌐 Frontend',   disabled: false },
    { id: 'java',     label: '☕ Java',        disabled: true  },
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="text-cyan-400 font-mono text-sm animate-pulse">Loading profile...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@700;900&family=Fira+Code:wght@400;500&family=DM+Sans:wght@400;600;700&display=swap');`}</style>

      {/* NAVBAR */}
      <nav className="border-b border-slate-800 bg-slate-900/80 backdrop-blur-xl px-6 py-4 flex items-center justify-between sticky top-0 z-50">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-cyan-400/10 border border-cyan-400/30 flex items-center justify-center">
            <Zap className="w-4 h-4 text-cyan-400" />
          </div>
          <span className="font-bold text-lg">Code<span className="text-cyan-400">Forge</span></span>
        </Link>
        <div className="flex items-center gap-4">
          <div className="text-right hidden sm:block">
            <p className="text-xs text-slate-500 font-mono">Logged in as</p>
            <p className="text-sm font-semibold text-cyan-400">{profile?.username || user?.email}</p>
          </div>
          <Link
            to="/skill-tree"
            title="Skill Tree"
            className="flex items-center gap-2 text-xs text-slate-400 hover:text-cyan-400 border border-slate-700 hover:border-cyan-500/50 px-3 py-2 rounded-lg transition-all"
          >
            <GitBranch className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Skill Tree</span>
          </Link>
          <button onClick={handleSignOut}
            className="flex items-center gap-2 text-xs text-slate-400 hover:text-red-400 border border-slate-700 hover:border-red-500/50 px-3 py-2 rounded-lg transition-all">
            <LogOut className="w-3 h-3" /> Sign Out
          </button>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-6 py-10">

        {/* STATS */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
          <h1 className="text-3xl font-black tracking-tight mb-1" style={{ fontFamily: 'Orbitron' }}>
            MISSION CONTROL
          </h1>
          <p className="text-slate-500 text-sm font-mono mb-8">
            Welcome back, {profile?.username || 'Developer'}
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: 'Total XP',      value: totalXP.toLocaleString(), icon: Zap,         color: '#22d3ee' },
              { label: 'Levels Done',   value: completedLevels,          icon: Trophy,       color: '#f59e0b' },
              { label: 'Missions Done', value: totalMissions,            icon: Star,         color: '#10b981' },
              { label: 'Rank',
                value: totalXP >= 5000 ? 'Senior' : totalXP >= 2000 ? 'Mid' : 'Junior',
                icon: CheckCircle, color: '#8b5cf6' },
            ].map((stat) => (
              <div key={stat.label} className="bg-slate-900 border border-slate-800 rounded-xl p-4">
                <stat.icon className="w-4 h-4 mb-2" style={{ color: stat.color }} />
                <p className="text-2xl font-black" style={{ color: stat.color, fontFamily: 'Orbitron' }}>
                  {stat.value}
                </p>
                <p className="text-xs text-slate-500 font-mono mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* PATH TABS */}
        <div className="flex gap-3 mb-8 flex-wrap">
          {tabs.map((tab) => (
            <button key={tab.id}
              onClick={() => { if (!tab.disabled) { setActiveTab(tab.id as PathType); setExpandedLevel(null); } }}
              disabled={tab.disabled}
              title={tab.disabled ? 'Coming Soon!' : ''}
              className={`px-5 py-2.5 rounded-lg font-semibold text-sm transition-all border flex items-center gap-2 ${
                activeTab === tab.id
                  ? 'bg-cyan-400 text-black border-cyan-400'
                  : tab.disabled
                  ? 'bg-slate-900 text-slate-600 border-slate-800 cursor-not-allowed opacity-50'
                  : 'bg-slate-900 text-slate-400 border-slate-700 hover:border-slate-500 cursor-pointer'
              }`}>
              {tab.label}
              {tab.disabled && (
                <span className="text-[9px] font-mono bg-slate-800 text-slate-500 px-1.5 py-0.5 rounded">SOON</span>
              )}
            </button>
          ))}
        </div>

        {/* LEVEL CARDS */}
        <div className="space-y-4">
          {levels.map((lvl, idx) => {
            const xpEarned  = getLevelXP(activeTab, lvl.level);
            const completed = isLevelCompleted(activeTab, lvl.level);
            const unlocked  = isLevelUnlocked(activeTab, lvl.level);
            const pct       = Math.min((xpEarned / lvl.xpMax) * 100, 100);
            const missions  = getLevelMissions(activeTab, lvl.level);
            const isExpanded = expandedLevel === lvl.level;

            return (
              <motion.div key={lvl.level}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.06 }}
                className={`border rounded-xl overflow-hidden transition-all ${
                  completed ? 'bg-slate-900 border-emerald-500/40' :
                  unlocked  ? 'bg-slate-900 border-slate-700' :
                              'bg-slate-950 border-slate-800 opacity-50'
                } ${unlocked ? 'cursor-pointer' : ''}`}>

                {/* ── LEVEL HEADER ── */}
                <div className="p-5"
                  onClick={() => unlocked && handleLevelClick(activeTab, lvl.level, unlocked)}>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      {completed ? <CheckCircle className="w-5 h-5 text-emerald-400" /> :
                       unlocked  ? <Circle      className="w-5 h-5 text-slate-500" /> :
                                   <Lock        className="w-5 h-5 text-slate-600" />}
                      <div>
                        <div className="flex items-center gap-2 mb-0.5">
                          <p className="text-xs font-mono" style={{ color: lvl.color }}>LEVEL {lvl.level}</p>
                          {(lvl as any).isAI && (
                            <span className="text-[9px] font-mono px-1.5 py-0.5 rounded-full border font-bold"
                              style={{ background: '#a855f715', color: '#a855f7', borderColor: '#a855f740' }}>
                              🤖 AI GENERATED
                            </span>
                          )}
                        </div>
                        <p className="font-bold text-sm">{lvl.name}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-mono text-sm font-bold" style={{ color: lvl.color }}>
                        {xpEarned} / {lvl.xpMax} XP
                      </p>
                      <p className="text-xs text-slate-500">Min pass: {lvl.minPass} XP</p>
                    </div>
                  </div>

                  {/* XP bar */}
                  <div className="h-2 bg-slate-800 rounded-full overflow-hidden mb-3 relative">
                    <div className="h-full rounded-full transition-all duration-700"
                      style={{ width: `${pct}%`, background: lvl.color }} />
                    <div className="absolute top-0 bottom-0 w-0.5 bg-white opacity-30"
                      style={{ left: `${(lvl.minPass / lvl.xpMax) * 100}%` }} />
                  </div>

                  <div className="flex items-center justify-between">
                    <p className="text-xs text-slate-500 font-mono">
                      {getDisplayMissions(activeTab, lvl.level)} mission{getDisplayMissions(activeTab, lvl.level) !== 1 ? 's' : ''} completed
                      {completed && ' · ✅ Level Passed'}
                    </p>
                    <div className="flex items-center gap-2">
                      {unlocked && !completed && (
                        <span className="text-xs font-bold px-4 py-1.5 rounded-full border flex items-center gap-1.5"
                          style={{ color: '#000', background: lvl.color, borderColor: lvl.color }}>
                          {xpEarned > 0 ? '▶ Continue' : '🚀 Launch'}
                        </span>
                      )}
                      {completed && (
                        <span className="text-xs font-semibold px-3 py-1 rounded-full border"
                          style={{ color: lvl.color, borderColor: lvl.color + '40', background: lvl.color + '10' }}>
                          Completed ✓
                        </span>
                      )}
                      {missions.length > 0 && (
                        <button
                          onClick={(e) => { e.stopPropagation(); setExpandedLevel(isExpanded ? null : lvl.level); }}
                          className="flex items-center gap-1 text-xs text-slate-400 hover:text-slate-200 border border-slate-700 hover:border-slate-500 px-2 py-1.5 rounded-lg transition-all">
                          {isExpanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                          Details
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {/* ── MISSION BREAKDOWN (expandable) ── */}
                <AnimatePresence>
                  {isExpanded && missions.length > 0 && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden border-t border-slate-800">
                      <div className="px-5 py-4 space-y-2">
                        <p className="text-xs text-slate-500 font-mono mb-3 uppercase tracking-widest">Mission Log</p>
                        {missions.map((m, i) => (
                          <div key={i} className="flex items-center justify-between py-2 px-3 rounded-lg bg-slate-800/50">
                            <div className="flex items-center gap-2">
                              <span className="text-emerald-400 text-xs">✓</span>
                              <span className="text-xs font-medium text-slate-200">
                                {m.mission_title || `Mission ${m.mission}`}
                              </span>
                            </div>
                            <div className="flex items-center gap-3">
                              {m.hints_used > 0 && (
                                <span className="text-xs text-yellow-500 font-mono">
                                  💡 {m.hints_used} hint{m.hints_used !== 1 ? 's' : ''}
                                </span>
                              )}
                              <span className="text-xs font-bold font-mono"
                                style={{ color: lvl.color }}>
                                +{m.xp_earned} XP
                              </span>
                            </div>
                          </div>
                        ))}
                        <div className="flex justify-between pt-2 border-t border-slate-700 mt-2">
                          <span className="text-xs text-slate-500 font-mono">Total earned</span>
                          <span className="text-xs font-bold font-mono" style={{ color: lvl.color }}>
                            {xpEarned} XP
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </motion.div>
            );
          })}
        </div>

        {/* EMPTY STATE */}
        {progress.length === 0 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
            className="text-center mt-10 py-12 border border-dashed border-slate-800 rounded-xl">
            <Zap className="w-10 h-10 text-cyan-400/40 mx-auto mb-3" />
            <p className="text-slate-500 text-sm font-mono">No missions completed yet.</p>
            <p className="text-slate-600 text-xs mt-1">Complete a mission to see your progress here!</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
