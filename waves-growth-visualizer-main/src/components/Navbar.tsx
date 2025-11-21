import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Code2, Menu, X, Moon, Sun, ExternalLink } from "lucide-react";
import { useTheme } from "next-themes";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuPortal,
} from "@/components/ui/dropdown-menu";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Students", path: "/students" },
    { name: "About", path: "/about" },
  ];

  const handleAnalyzerClick = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/80 backdrop-blur-lg shadow-soft"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16 md:h-18 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-1.5 sm:gap-2 group shrink-0">
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
              className="p-1 sm:p-1.5 md:p-2 rounded-md sm:rounded-lg md:rounded-xl bg-gradient-primary"
            >
              <Code2 className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-primary-foreground" />
            </motion.div>
            <span className="text-sm sm:text-base md:text-lg lg:text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              CF Analyzer
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-4 lg:gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="relative group"
              >
                <span
                  className={`font-medium transition-colors ${
                    location.pathname === link.path
                      ? "text-primary"
                      : "text-foreground/70 hover:text-foreground"
                  }`}
                >
                  {link.name}
                </span>
                {location.pathname === link.path && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-primary rounded-full"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </Link>
            ))}

            {/* CF Analyzer Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg sm:rounded-xl bg-gradient-primary text-primary-foreground font-medium text-sm sm:text-base shadow-soft hover:shadow-hover transition-all"
                >
                  <ExternalLink className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  <span className="hidden sm:inline">CF Analyzer</span>
                  <span className="sm:hidden">Analyzer</span>
                </motion.button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="min-w-[240px] p-2">
                <DropdownMenuItem
                  className="flex items-center gap-3 px-4 py-3 cursor-pointer rounded-lg hover:bg-primary/10 transition-colors"
                  onSelect={() => handleAnalyzerClick('https://stunning-mermaid-743fc5.netlify.app/')}
                >
                  <div className="p-2 rounded-lg bg-primary/10">
                    <ExternalLink className="w-4 h-4 text-primary" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-medium">Original Version</span>
                    <span className="text-xs text-muted-foreground">Classic analyzer</span>
                  </div>
                </DropdownMenuItem>
                <DropdownMenuItem
                  className="flex items-center gap-3 px-4 py-3 cursor-pointer rounded-lg hover:bg-primary/10 transition-colors"
                  onSelect={() => handleAnalyzerClick('https://cf-jade.vercel.app/')}
                >
                  <div className="p-2 rounded-lg bg-accent/10">
                    <ExternalLink className="w-4 h-4 text-accent" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-medium">Beta Version</span>
                    <span className="text-xs text-muted-foreground">New features</span>
                  </div>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Dark Mode Toggle */}
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="p-2 rounded-lg hover:bg-secondary transition-colors"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? (
                <Sun className="w-5 h-5" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-secondary transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden py-4 border-t border-border"
          >
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`block py-3 px-4 rounded-lg mb-2 transition-colors ${
                  location.pathname === link.path
                    ? "bg-gradient-primary text-primary-foreground"
                    : "hover:bg-secondary"
                }`}
              >
                {link.name}
              </Link>
            ))}

            {/* Mobile CF Analyzer Options */}
            <div className="mt-4 pt-4 border-t border-border">
              <p className="px-4 text-sm font-medium text-muted-foreground mb-2">CF Analyzer</p>
              <button
                onClick={() => {
                  handleAnalyzerClick('https://stunning-mermaid-743fc5.netlify.app/');
                  setMobileMenuOpen(false);
                }}
                className="w-full flex items-center gap-2 py-3 px-4 rounded-lg mb-2 hover:bg-secondary transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                <span>CF Analyzer (Original)</span>
              </button>
              <button
                onClick={() => {
                  handleAnalyzerClick('https://cf-jade.vercel.app/');
                  setMobileMenuOpen(false);
                }}
                className="w-full flex items-center gap-2 py-3 px-4 rounded-lg mb-2 hover:bg-secondary transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                <span>CF Beta Version</span>
              </button>
            </div>

            {/* Mobile Dark Mode Toggle */}
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="w-full flex items-center gap-2 py-3 px-4 rounded-lg mt-2 hover:bg-secondary transition-colors"
            >
              {theme === "dark" ? (
                <>
                  <Sun className="w-5 h-5" />
                  <span>Light Mode</span>
                </>
              ) : (
                <>
                  <Moon className="w-5 h-5" />
                  <span>Dark Mode</span>
                </>
              )}
            </button>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
};

export default Navbar;