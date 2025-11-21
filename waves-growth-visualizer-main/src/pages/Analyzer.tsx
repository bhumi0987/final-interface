import { useState, useEffect, useMemo } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Search, TrendingUp, Award, Target, BarChart3, Moon, Sun, Code2, Trophy, Activity, ArrowLeft, BookOpen, Lightbulb, Star } from "lucide-react";
import { useTheme } from "next-themes";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip as RechartsTooltip, 
  Legend,
  BarChart as RechartsBarChart,
  Bar
} from "recharts";

interface UserInfo {
  handle: string;
  rating?: number;
  maxRating?: number;
  rank?: string;
  maxRank?: string;
  avatar?: string;
  titlePhoto?: string;
}

interface Submission {
  id: number;
  contestId?: number;
  problem: {
    name: string;
    rating?: number;
    tags: string[];
  };
  verdict: string;
  creationTimeSeconds: number;
}

const COLORS = {
  primary: '#6762fc',
  accent: '#f97316',
  success: '#22c55e',
  error: '#ef4444',
  warning: '#eab308',
  info: '#3b82f6',
  purple: '#a855f7',
  pink: '#ec4899',
  cyan: '#06b6d4',
};

const VERDICT_COLORS: Record<string, string> = {
  'OK': COLORS.success,
  'WRONG_ANSWER': COLORS.error,
  'TIME_LIMIT_EXCEEDED': COLORS.warning,
  'RUNTIME_ERROR': COLORS.purple,
  'COMPILATION_ERROR': COLORS.pink,
  'MEMORY_LIMIT_EXCEEDED': COLORS.cyan,
};

const Analyzer = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { theme, setTheme } = useTheme();
  const [username, setUsername] = useState("");
  const [loading, setLoading] = useState(false);
  const [userInfo, setUserInfo] = useState<UserInfo | null>(null);
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const urlUsername = searchParams.get("username");
    const autoSearch = searchParams.get("autoSearch");
    
    if (urlUsername) {
      setUsername(urlUsername);
      if (autoSearch === "true") {
        fetchUserData(urlUsername);
      }
    }
  }, [searchParams]);

  const fetchUserData = async (handle: string) => {
    if (!handle.trim()) return;
    
    setLoading(true);
    setError("");
    
    try {
      // Fetch user info
      const userResponse = await fetch(
        `https://codeforces.com/api/user.info?handles=${handle}`
      );
      const userData = await userResponse.json();
      
      if (userData.status !== "OK") {
        throw new Error("User not found");
      }
      
      setUserInfo(userData.result[0]);
      
      // Fetch submissions (increased to 1000 for better analysis)
      const submissionsResponse = await fetch(
        `https://codeforces.com/api/user.status?handle=${handle}&from=1&count=1000`
      );
      const submissionsData = await submissionsResponse.json();
      
      if (submissionsData.status === "OK") {
        setSubmissions(submissionsData.result);
      }
    } catch (err) {
      setError("Failed to fetch user data. Please check the username and try again.");
      setUserInfo(null);
      setSubmissions([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchUserData(username);
  };

  const getAcceptedSubmissions = () => {
    return submissions.filter(s => s.verdict === "OK");
  };

  const getUniqueProblems = () => {
    const problems = new Set();
    getAcceptedSubmissions().forEach(s => {
      if (s.contestId && s.problem) {
        problems.add(`${s.contestId}-${s.problem.name}`);
      }
    });
    return problems.size;
  };

  const getRatingColor = (rating?: number) => {
    if (!rating) return "text-muted-foreground";
    if (rating < 1200) return "text-gray-500";
    if (rating < 1400) return "text-green-500";
    if (rating < 1600) return "text-cyan-500";
    if (rating < 1900) return "text-blue-500";
    if (rating < 2100) return "text-purple-500";
    if (rating < 2300) return "text-orange-500";
    return "text-red-500";
  };

  // Analytics calculations
  const verdictDistribution = useMemo(() => {
    const verdicts: Record<string, number> = {};
    submissions.forEach(s => {
      verdicts[s.verdict] = (verdicts[s.verdict] || 0) + 1;
    });
    return Object.entries(verdicts)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 6);
  }, [submissions]);

  const difficultyDistribution = useMemo(() => {
    const difficulties: Record<string, number> = {};
    getAcceptedSubmissions().forEach(s => {
      if (s.problem.rating) {
        const range = Math.floor(s.problem.rating / 200) * 200;
        const key = `${range}-${range + 199}`;
        difficulties[key] = (difficulties[key] || 0) + 1;
      }
    });
    return Object.entries(difficulties)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => parseInt(a.name) - parseInt(b.name));
  }, [submissions]);

  const tagDistribution = useMemo(() => {
    const tags: Record<string, number> = {};
    getAcceptedSubmissions().forEach(s => {
      s.problem.tags.forEach(tag => {
        tags[tag] = (tags[tag] || 0) + 1;
      });
    });
    return Object.entries(tags)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 10);
  }, [submissions]);

  const activityHeatmap = useMemo(() => {
    const heatmap: Record<string, number> = {};
    submissions.forEach(s => {
      const date = new Date(s.creationTimeSeconds * 1000);
      const dateStr = date.toISOString().split('T')[0];
      heatmap[dateStr] = (heatmap[dateStr] || 0) + 1;
    });
    
    // Get last 90 days
    const days = [];
    const today = new Date();
    for (let i = 89; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      days.push({
        date: dateStr,
        count: heatmap[dateStr] || 0,
        day: date.getDay(),
        week: Math.floor(i / 7)
      });
    }
    return days;
  }, [submissions]);

  const submissionTrend = useMemo(() => {
    const trend: Record<string, { accepted: number; total: number }> = {};
    submissions.forEach(s => {
      const date = new Date(s.creationTimeSeconds * 1000);
      const monthYear = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      if (!trend[monthYear]) {
        trend[monthYear] = { accepted: 0, total: 0 };
      }
      trend[monthYear].total += 1;
      if (s.verdict === 'OK') {
        trend[monthYear].accepted += 1;
      }
    });
    
    return Object.entries(trend)
      .map(([month, data]) => ({
        month,
        accepted: data.accepted,
        total: data.total,
        successRate: Math.round((data.accepted / data.total) * 100)
      }))
      .sort((a, b) => a.month.localeCompare(b.month))
      .slice(-12);
  }, [submissions]);

  const stats = useMemo(() => {
    const accepted = getAcceptedSubmissions();
    const avgAttempts = submissions.length > 0 ? (submissions.length / getUniqueProblems()).toFixed(1) : '0';
    const successRate = submissions.length > 0 ? Math.round((accepted.length / submissions.length) * 100) : 0;
    
    return {
      avgAttempts,
      successRate,
      maxStreak: 0, // Can be calculated from activity data
      recentActivity: activityHeatmap.slice(-7).reduce((sum, day) => sum + day.count, 0)
    };
  }, [submissions, activityHeatmap]);

  return (
    <div className="min-h-screen pt-16 sm:pt-20 md:pt-24 lg:pt-28 pb-8 sm:pb-12 md:pb-16 lg:pb-20">
      <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
        {/* Back Button */}
        {searchParams.get("username") && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="mb-6"
          >
            <Button
              onClick={() => navigate("/students")}
              variant="ghost"
              className="gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Students
            </Button>
          </motion.div>
        )}

        {/* Header with Theme Toggle */}
        <div className="flex items-center justify-between mb-6 sm:mb-8 gap-2 sm:gap-4">
          <motion.h1 
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold flex-1 min-w-0"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              CodeForces Analyzer
            </span>
          </motion.h1>
          
          <Button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            variant="outline"
            size="icon"
            className="rounded-full shrink-0 w-10 h-10 sm:w-11 sm:h-11"
          >
            {theme === "dark" ? (
              <Sun className="w-5 h-5" />
            ) : (
              <Moon className="w-5 h-5" />
            )}
          </Button>
        </div>

        {/* Search Bar - Fully responsive */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="max-w-2xl mx-auto mb-8 sm:mb-10 md:mb-12"
        >
          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3 sm:gap-2">
            <div className="relative flex-1 w-full">
              <Search className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4 sm:w-5 sm:h-5" />
              <Input
                type="text"
                placeholder="Enter CodeForces username..."
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="pl-10 sm:pl-12 pr-4 py-5 sm:py-6 text-base sm:text-lg rounded-xl border-2 focus:border-primary transition-all w-full"
              />
            </div>
            <Button 
              type="submit" 
              size="lg"
              disabled={loading}
              className="px-6 sm:px-8 py-5 sm:py-6 rounded-xl w-full sm:w-auto touch-manipulation"
            >
              {loading ? "Searching..." : "Analyze"}
            </Button>
          </form>
          {error && (
            <p className="text-destructive text-sm mt-2 text-center">{error}</p>
          )}
        </motion.div>

        {/* Loading State */}
        {loading && (
          <div className="space-y-6">
            <Card className="p-6">
              <div className="flex items-center gap-4">
                <Skeleton className="w-20 h-20 rounded-full" />
                <div className="space-y-2 flex-1">
                  <Skeleton className="h-8 w-48" />
                  <Skeleton className="h-4 w-32" />
                </div>
              </div>
            </Card>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <Card key={i} className="p-6">
                  <Skeleton className="h-12 w-12 rounded-lg mb-4" />
                  <Skeleton className="h-6 w-24 mb-2" />
                  <Skeleton className="h-8 w-16" />
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* User Info and Analytics */}
        {userInfo && !loading && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {/* Profile Card */}
            <Card className="p-6 md:p-8 bg-gradient-to-br from-primary/5 via-accent/5 to-primary/5">
              <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
                {userInfo.avatar && (
                  <motion.img
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    src={userInfo.avatar}
                    alt={userInfo.handle}
                    className="w-24 h-24 rounded-full border-4 border-primary/20"
                  />
                )}
                <div className="flex-1 text-center md:text-left">
                  <motion.h2 
                    className="text-3xl md:text-4xl font-bold mb-2"
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                  >
                    <span className="bg-gradient-primary bg-clip-text text-transparent">
                      {userInfo.handle}
                    </span>
                  </motion.h2>
                  <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-lg">
                    <span className={`font-semibold ${getRatingColor(userInfo.rating)}`}>
                      {userInfo.rank || "Unrated"}
                    </span>
                    {userInfo.rating && (
                      <span className={`font-bold ${getRatingColor(userInfo.rating)}`}>
                        Rating: {userInfo.rating}
                      </span>
                    )}
                    {userInfo.maxRating && (
                      <span className="text-muted-foreground">
                        Max: {userInfo.maxRating}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </Card>

            {/* Stats Grid - Responsive */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <Card className="p-4 md:p-6 hover:shadow-hover transition-all">
                  <div className="flex flex-col gap-2">
                    <div className="p-3 rounded-xl bg-primary/10 w-fit">
                      <TrendingUp className="w-5 h-5 md:w-6 md:h-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs md:text-sm text-muted-foreground">Current Rating</p>
                      <p className={`text-xl md:text-2xl font-bold ${getRatingColor(userInfo.rating)}`}>
                        {userInfo.rating || "N/A"}
                      </p>
                    </div>
                  </div>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Card className="p-4 md:p-6 hover:shadow-hover transition-all">
                  <div className="flex flex-col gap-2">
                    <div className="p-3 rounded-xl bg-green-500/10 w-fit">
                      <Target className="w-5 h-5 md:w-6 md:h-6 text-green-500" />
                    </div>
                    <div>
                      <p className="text-xs md:text-sm text-muted-foreground">Problems Solved</p>
                      <p className="text-xl md:text-2xl font-bold text-green-500">
                        {getUniqueProblems()}
                      </p>
                    </div>
                  </div>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Card className="p-4 md:p-6 hover:shadow-hover transition-all">
                  <div className="flex flex-col gap-2">
                    <div className="p-3 rounded-xl bg-blue-500/10 w-fit">
                      <BarChart3 className="w-5 h-5 md:w-6 md:h-6 text-blue-500" />
                    </div>
                    <div>
                      <p className="text-xs md:text-sm text-muted-foreground">Success Rate</p>
                      <p className="text-xl md:text-2xl font-bold text-blue-500">
                        {stats.successRate}%
                      </p>
                    </div>
                  </div>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <Card className="p-4 md:p-6 hover:shadow-hover transition-all">
                  <div className="flex flex-col gap-2">
                    <div className="p-3 rounded-xl bg-orange-500/10 w-fit">
                      <Activity className="w-5 h-5 md:w-6 md:h-6 text-orange-500" />
                    </div>
                    <div>
                      <p className="text-xs md:text-sm text-muted-foreground">Last 7 Days</p>
                      <p className="text-xl md:text-2xl font-bold text-orange-500">
                        {stats.recentActivity}
                      </p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            </div>

            {/* Visualizations Tabs - Responsive */}
            <Tabs defaultValue="getting-started" className="w-full">
              <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 mb-4 sm:mb-6 gap-1 sm:gap-2">
                <TabsTrigger value="getting-started">Getting Started</TabsTrigger>
                <TabsTrigger value="progress">Your Progress</TabsTrigger>
                <TabsTrigger value="charts">Problem Stats</TabsTrigger>
                <TabsTrigger value="submissions">Recent Activity</TabsTrigger>
              </TabsList>

              {/* Getting Started Guide */}
              <TabsContent value="getting-started">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="p-6 bg-gradient-to-br from-primary/5 to-accent/5">
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-xl bg-primary/10 shrink-0">
                        <BookOpen className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold mb-2">
                          <span className="bg-gradient-primary bg-clip-text text-transparent">
                            What is Codeforces?
                          </span>
                        </h3>
                        <p className="text-sm text-muted-foreground mb-4">
                          Codeforces is a competitive programming platform where you solve algorithmic problems and participate in contests to improve your coding skills.
                        </p>
                        <ul className="space-y-2 text-sm">
                          <li className="flex items-start gap-2">
                            <span className="text-primary mt-0.5">•</span>
                            <span>Solve problems of varying difficulty</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-primary mt-0.5">•</span>
                            <span>Participate in regular contests</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-primary mt-0.5">•</span>
                            <span>Earn rating and climb the ranks</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-6 bg-gradient-to-br from-green-500/5 to-blue-500/5">
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-xl bg-green-500/10 shrink-0">
                        <Lightbulb className="w-6 h-6 text-green-500" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold mb-2 text-green-500">
                          Tips for Beginners
                        </h3>
                        <ul className="space-y-3 text-sm">
                          <li className="flex items-start gap-2">
                            <span className="text-green-500 mt-0.5">1.</span>
                            <span>Start with easy problems (800-1000 rating)</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-green-500 mt-0.5">2.</span>
                            <span>Practice regularly - consistency is key!</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-green-500 mt-0.5">3.</span>
                            <span>Learn from editorial solutions</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-green-500 mt-0.5">4.</span>
                            <span>Don't give up - every problem teaches something</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-6 md:col-span-2 bg-gradient-to-br from-orange-500/5 to-red-500/5">
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-xl bg-orange-500/10 shrink-0">
                        <Target className="w-6 h-6 text-orange-500" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold mb-2 text-orange-500">
                          Understanding Your Stats
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                          <div className="p-4 rounded-lg bg-background/50">
                            <p className="text-sm font-medium mb-1">Problems Solved</p>
                            <p className="text-xs text-muted-foreground">
                              Total unique problems you've successfully solved
                            </p>
                          </div>
                          <div className="p-4 rounded-lg bg-background/50">
                            <p className="text-sm font-medium mb-1">Success Rate</p>
                            <p className="text-xs text-muted-foreground">
                              Percentage of accepted submissions
                            </p>
                          </div>
                          <div className="p-4 rounded-lg bg-background/50">
                            <p className="text-sm font-medium mb-1">Rating</p>
                            <p className="text-xs text-muted-foreground">
                              Your skill level based on contest performance
                            </p>
                          </div>
                          <div className="p-4 rounded-lg bg-background/50">
                            <p className="text-sm font-medium mb-1">Recent Activity</p>
                            <p className="text-xs text-muted-foreground">
                              Number of submissions in the last 7 days
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card>
                </div>
              </TabsContent>

              {/* Your Progress */}
              <TabsContent value="progress">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card className="p-6">
                    <h3 className="text-xl font-bold mb-4">
                      <span className="bg-gradient-primary bg-clip-text text-transparent flex items-center gap-2">
                        <Trophy className="w-6 h-6" />
                        Your Achievements
                      </span>
                    </h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 rounded-lg bg-gradient-to-r from-primary/10 to-accent/10">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center">
                            <Star className="w-6 h-6 text-primary-foreground" />
                          </div>
                          <div>
                            <p className="font-semibold">Problems Solved</p>
                            <p className="text-sm text-muted-foreground">Keep solving!</p>
                          </div>
                        </div>
                        <p className="text-2xl font-bold text-primary">{getUniqueProblems()}</p>
                      </div>

                      <div className="flex items-center justify-between p-4 rounded-lg bg-gradient-to-r from-green-500/10 to-blue-500/10">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center">
                            <Target className="w-6 h-6 text-green-500" />
                          </div>
                          <div>
                            <p className="font-semibold">Success Rate</p>
                            <p className="text-sm text-muted-foreground">Accuracy matters</p>
                          </div>
                        </div>
                        <p className="text-2xl font-bold text-green-500">{stats.successRate}%</p>
                      </div>

                      <div className="flex items-center justify-between p-4 rounded-lg bg-gradient-to-r from-orange-500/10 to-red-500/10">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-full bg-orange-500/20 flex items-center justify-center">
                            <Activity className="w-6 h-6 text-orange-500" />
                          </div>
                          <div>
                            <p className="font-semibold">This Week</p>
                            <p className="text-sm text-muted-foreground">Stay consistent</p>
                          </div>
                        </div>
                        <p className="text-2xl font-bold text-orange-500">{stats.recentActivity}</p>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-6">
                    <h3 className="text-xl font-bold mb-4">
                      <span className="bg-gradient-primary bg-clip-text text-transparent">
                        Next Steps
                      </span>
                    </h3>
                    <div className="space-y-3">
                      <div className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors">
                        <p className="font-medium mb-1">🎯 Set a Goal</p>
                        <p className="text-sm text-muted-foreground">
                          Try to solve at least 3 problems this week
                        </p>
                      </div>
                      <div className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors">
                        <p className="font-medium mb-1">📚 Learn New Topics</p>
                        <p className="text-sm text-muted-foreground">
                          Check the "Problem Stats" tab to see which topics you should practice
                        </p>
                      </div>
                      <div className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors">
                        <p className="font-medium mb-1">🏆 Join Contests</p>
                        <p className="text-sm text-muted-foreground">
                          Participate in Codeforces contests to improve your rating
                        </p>
                      </div>
                      <div className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors">
                        <p className="font-medium mb-1">💪 Stay Motivated</p>
                        <p className="text-sm text-muted-foreground">
                          Every expert was once a beginner. Keep practicing!
                        </p>
                      </div>
                    </div>
                  </Card>
                </div>
              </TabsContent>

              {/* Problem Stats */}
              <TabsContent value="charts">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Verdict Distribution */}
                  <Card className="p-6">
                    <h3 className="text-xl font-bold mb-4">
                      <span className="bg-gradient-primary bg-clip-text text-transparent">
                        Verdict Distribution
                      </span>
                    </h3>
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={verdictDistribution}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                        >
                          {verdictDistribution.map((entry, index) => (
                            <Cell 
                              key={`cell-${index}`} 
                              fill={VERDICT_COLORS[entry.name] || COLORS.primary} 
                            />
                          ))}
                        </Pie>
                        <RechartsTooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </Card>

                  {/* Difficulty Distribution */}
                  <Card className="p-6">
                    <h3 className="text-xl font-bold mb-4">
                      <span className="bg-gradient-primary bg-clip-text text-transparent">
                        Problem Difficulty
                      </span>
                    </h3>
                    <ResponsiveContainer width="100%" height={300}>
                      <RechartsBarChart data={difficultyDistribution}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
                        <YAxis />
                        <RechartsTooltip />
                        <Bar dataKey="value" fill={COLORS.primary} />
                      </RechartsBarChart>
                    </ResponsiveContainer>
                  </Card>

                  {/* Tag Distribution */}
                  <Card className="p-6 lg:col-span-2">
                    <h3 className="text-xl font-bold mb-4">
                      <span className="bg-gradient-primary bg-clip-text text-transparent">
                        Top Problem Tags
                      </span>
                    </h3>
                    <ResponsiveContainer width="100%" height={300}>
                      <RechartsBarChart data={tagDistribution} layout="vertical">
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis type="number" />
                        <YAxis dataKey="name" type="category" width={150} />
                        <RechartsTooltip />
                        <Bar dataKey="value" fill={COLORS.accent} />
                      </RechartsBarChart>
                    </ResponsiveContainer>
                  </Card>
                </div>
              </TabsContent>

              {/* Recent Activity */}
              <TabsContent value="submissions">
                <Card className="p-6">
                  <h3 className="text-2xl font-bold mb-6">
                    <span className="bg-gradient-primary bg-clip-text text-transparent">
                      Recent Submissions
                    </span>
                  </h3>
                  <div className="space-y-3 max-h-[600px] overflow-y-auto">
                    {submissions.slice(0, 50).map((submission, index) => (
                      <motion.div
                        key={submission.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.02 }}
                        className={`p-4 rounded-lg border ${
                          submission.verdict === "OK"
                            ? "bg-green-500/5 border-green-500/20"
                            : "bg-destructive/5 border-destructive/20"
                        }`}
                      >
                        <div className="flex items-center justify-between flex-wrap gap-2">
                          <div className="flex-1 min-w-0">
                            <p className="font-semibold truncate">
                              <span className="bg-gradient-primary bg-clip-text text-transparent">
                                {submission.problem.name}
                              </span>
                            </p>
                            <div className="flex gap-2 text-sm text-muted-foreground flex-wrap">
                              {submission.problem.rating && (
                                <span>Rating: {submission.problem.rating}</span>
                              )}
                              {submission.problem.tags.length > 0 && (
                                <span>• {submission.problem.tags.slice(0, 2).join(', ')}</span>
                              )}
                            </div>
                          </div>
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap ${
                              submission.verdict === "OK"
                                ? "bg-green-500/20 text-green-500"
                                : "bg-destructive/20 text-destructive"
                            }`}
                          >
                            {submission.verdict}
                          </span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </Card>
              </TabsContent>
            </Tabs>
          </motion.div>
        )}

        {/* Empty State - Only show if not accessed via student card */}
        {!userInfo && !loading && !searchParams.get("username") && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-20"
          >
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-primary/10 flex items-center justify-center">
              <Search className="w-12 h-12 text-primary" />
            </div>
            <h3 className="text-2xl font-bold mb-2">
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                Access via Student Card
              </span>
            </h3>
            <p className="text-muted-foreground max-w-md mx-auto mb-6">
              To view CodeForces analysis, please select a student from the Students page.
            </p>
            <Button onClick={() => navigate("/students")} size="lg">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Go to Students
            </Button>
          </motion.div>
        )}

        {/* Regular empty state when username is provided but no data yet */}
        {!userInfo && !loading && searchParams.get("username") && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-20"
          >
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-primary/10 flex items-center justify-center">
              <Search className="w-12 h-12 text-primary" />
            </div>
            <h3 className="text-2xl font-bold mb-2">
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                Start Analyzing
              </span>
            </h3>
            <p className="text-muted-foreground max-w-md mx-auto">
              Enter a CodeForces username above to view detailed statistics and problem-solving patterns.
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Analyzer;