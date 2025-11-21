import { motion } from "framer-motion";
import { LineChart, Eye, Sparkles, Database, TrendingUp, Award } from "lucide-react";
import { Card } from "@/components/ui/card";

const About = () => {
  const features = [
    {
      icon: Database,
      title: "Real-time Tracking",
      description: "Fetch live data directly from Codeforces API to ensure accuracy and up-to-date information.",
    },
    {
      icon: LineChart,
      title: "Progress Visualization",
      description: "Beautiful charts and graphs that show your rating changes, problem-solving patterns, and growth over time.",
    },
    {
      icon: Award,
      title: "Achievement Insights",
      description: "Track solved problems, contest participation, and milestones with detailed statistics.",
    },
    {
      icon: TrendingUp,
      title: "Growth Analytics",
      description: "Understand your strengths and areas for improvement with comprehensive performance analysis.",
    },
    {
      icon: Eye,
      title: "Motivating UI",
      description: "Clean, modern interface designed to inspire and motivate your competitive programming journey.",
    },
    {
      icon: Sparkles,
      title: "Easy to Use",
      description: "Simple, intuitive design that makes analyzing your progress effortless and enjoyable.",
    },
  ];

  return (
    <div className="min-h-screen pt-16 sm:pt-20 md:pt-24 lg:pt-28 pb-8 sm:pb-12 md:pb-16">
      <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12 sm:mb-16 md:mb-20"
        >
          <motion.h1 
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 relative"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.span 
              className="bg-gradient-primary bg-clip-text text-transparent inline-block"
              animate={{ 
                scale: [1, 1.02, 1],
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              About Codeforces Analyzer
            </motion.span>
            <motion.div
              className="absolute -inset-2 bg-gradient-primary opacity-20 blur-2xl -z-10"
              animate={{ 
                opacity: [0.2, 0.4, 0.2],
                scale: [1, 1.1, 1],
              }}
              transition={{ duration: 3, repeat: Infinity }}
            />
          </motion.h1>
          <motion.p 
            className="text-sm sm:text-base md:text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Empowering competitive programmers with insights and visualizations
          </motion.p>
        </motion.div>

        {/* Problem & Solution */}
        <div className="max-w-4xl mx-auto mb-12 sm:mb-16 md:mb-20 space-y-6 sm:space-y-10 md:space-y-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            whileHover={{ scale: 1.02, x: 5 }}
          >
            <Card className="p-4 sm:p-6 md:p-8 border-2 border-destructive/20 bg-destructive/5 hover:shadow-hover transition-all duration-300">
              <motion.h2 
                className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 flex items-center gap-2 sm:gap-3"
                initial={{ x: -10 }}
                whileInView={{ x: 0 }}
                transition={{ delay: 0.2 }}
              >
                <motion.div 
                  className="w-10 h-10 rounded-full bg-destructive/10 flex items-center justify-center"
                  animate={{ rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <span className="text-2xl">⚠️</span>
                </motion.div>
                <span className="relative">
                  The Problem
                  <motion.div
                    className="absolute -bottom-1 left-0 h-0.5 bg-destructive"
                    initial={{ width: 0 }}
                    whileInView={{ width: '100%' }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                  />
                </span>
              </motion.h2>
              <p className="text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed px-1">
                Codeforces is an excellent platform for competitive programming, but it provides 
                limited insights into your progress. While you can see your current rating, 
                there's no comprehensive view of your growth journey, problem-solving patterns, 
                or detailed performance analytics over time.
              </p>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            whileHover={{ scale: 1.02, x: -5 }}
          >
            <Card className="p-4 sm:p-6 md:p-8 border-2 border-primary/20 bg-primary/5 hover:shadow-hover transition-all duration-300">
              <motion.h2 
                className="text-2xl font-bold mb-4 flex items-center gap-3"
                initial={{ x: 10 }}
                whileInView={{ x: 0 }}
                transition={{ delay: 0.2 }}
              >
                <motion.div 
                  className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <span className="text-2xl">✅</span>
                </motion.div>
                <span className="relative">
                  Our Solution
                  <motion.div
                    className="absolute -bottom-1 left-0 h-0.5 bg-gradient-primary"
                    initial={{ width: 0 }}
                    whileInView={{ width: '100%' }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                  />
                </span>
              </motion.h2>
              <p className="text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed px-1">
                The Codeforces Analyzer bridges this gap by fetching your complete Codeforces 
                history and transforming it into beautiful, interactive visualizations. Track 
                your rating changes, analyze solved problems, view contest performance, and 
                discover insights that help you improve faster. All presented in a clean, 
                motivating interface designed to celebrate your progress.
              </p>
            </Card>
          </motion.div>
        </div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.h2 
            className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-6 sm:mb-10 md:mb-12 relative"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <span className="relative inline-block">
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                Powerful Features
              </span>
              <motion.div
                className="absolute -inset-4 bg-gradient-primary opacity-10 blur-xl -z-10"
                animate={{ 
                  scale: [1, 1.2, 1],
                  opacity: [0.1, 0.2, 0.1],
                }}
                transition={{ duration: 3, repeat: Infinity }}
              />
            </span>
          </motion.h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ y: -8, scale: 1.03 }}
              >
                <Card className="p-5 sm:p-6 h-full hover:shadow-hover transition-all duration-300 border-border bg-card group hover:border-primary/20 relative overflow-hidden touch-manipulation">
                  <motion.div
                    className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-5 transition-opacity duration-300"
                    initial={false}
                  />
                  <motion.div 
                    className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center mb-4 relative z-10"
                    whileHover={{ scale: 1.15, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    <feature.icon className="w-6 h-6 text-primary-foreground" />
                  </motion.div>
                  <motion.h3 
                    className="text-xl font-semibold mb-2 relative"
                    initial={{ x: 0 }}
                    whileHover={{ x: 5 }}
                  >
                    {feature.title}
                    <motion.div
                      className="absolute -bottom-1 left-0 h-0.5 bg-gradient-primary"
                      initial={{ width: 0 }}
                      whileHover={{ width: '100%' }}
                      transition={{ duration: 0.3 }}
                    />
                  </motion.h3>
                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20"
        >
          <Card className="p-6 sm:p-8 md:p-12 text-center bg-gradient-primary border-0">
            <h2 className="text-2xl sm:text-3xl font-bold text-primary-foreground mb-3 sm:mb-4 px-2">
              Ready to analyze your journey?
            </h2>
            <p className="text-primary-foreground/90 text-sm sm:text-base md:text-lg mb-6 sm:mb-8 max-w-2xl mx-auto px-2">
              Join hundreds of competitive programmers who are tracking their growth and 
              improving faster with data-driven insights.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.location.href = "/students"}
              className="px-6 py-3 sm:px-8 sm:py-4 bg-white text-primary font-semibold rounded-lg sm:rounded-xl shadow-lg hover:shadow-xl transition-all text-sm sm:text-base"
            >
              Get Started Now
            </motion.button>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
