import React, { useState, useEffect, useRef, useMemo, FormEvent } from "react";
import {
  Sun,
  Moon,
  Menu,
  X,
  Search,
  ArrowUpRight,
  Mail,
  MapPin,
  Github,
  Twitter,
  Linkedin,
  ChevronUp,
  Heart,
  Bookmark,
  Calendar,
  Clock,
  ArrowRight,
  Send,
  CheckCircle,
  MessageSquare,
  User,
  Filter,
  Eye,
  BookOpen
} from "lucide-react";

// --- Types ---
interface Comment {
  id: string;
  author: string;
  content: string;
  timestamp: string;
}

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string[];
  category: "Tech" | "Design" | "Life";
  date: string;
  readTime: string;
  views: number;
  initialLikes: number;
  image: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
}

// --- Sample Data ---
const SAMPLE_POSTS: BlogPost[] = [
  {
    id: "post-1",
    title: "The Future of Human-AI Collaboration",
    excerpt: "How generative interfaces and collaborative agents are redefining the creative process and everyday productivity.",
    category: "Tech",
    date: "July 1, 2026",
    readTime: "5 min read",
    views: 1240,
    initialLikes: 84,
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop",
    author: {
      name: "John Doe",
      role: "Tech & AI Enthusiast",
      avatar: "https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?q=80&w=150&h=150&auto=format&fit=crop"
    },
    content: [
      "Generative AI is no longer a futuristic novelty; it has become an integrated partner in modern creative suites and writing workflows. But we are only scratching the surface. The next phase of this paradigm shift lies not in larger models, but in more elegant, human-centric interfaces.",
      "As designers, developers, and writers, our interaction with machine intelligence is shifting from single-turn prompts to continuous, multi-agent collaborations. Imagine an infinite canvas where AI operates as a contextual assistant, predicting your next structural decision and offering elegant alternatives in real time.",
      "In this article, we explore the design philosophies that will govern future co-creation. We will look at visual context-preservation, multi-modal editing flows, and the psychological impact of working with non-human creative partners. The goal is clear: to augment human potential, not to replace it."
    ]
  },
  {
    id: "post-2",
    title: "Designing with Extreme Negative Space",
    excerpt: "Why the best interfaces of tomorrow are deleting clutter to prioritize breathing room, focus, and subtle micro-interactions.",
    category: "Design",
    date: "June 24, 2026",
    readTime: "4 min read",
    views: 954,
    initialLikes: 112,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop",
    author: {
      name: "Marcus Vance",
      role: "Lead Visual Craft",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop"
    },
    content: [
      "In an era where every pixel is monetized and every second of your attention is fought for, the ultimate luxury in user interface design is nothingness. Empty space is not empty; it is a powerful structural element that guides the user's attention, establishes rhythm, and conveys premium craftsmanship.",
      "Extreme negative space requires courage. It means stripping away secondary elements, hiding advanced parameters until contextual need, and trusting that your primary typography and layout can carry the weight of the experience.",
      "By looking at classic Bauhaus posters, modern physical audio hardware, and selective digital workspaces, we can learn how to orchestrate visual pauses. When done correctly, minimalism doesn't look unfinished—it looks highly intentional, calming, and profoundly luxurious."
    ]
  },
  {
    id: "post-3",
    title: "The Rise of Local-First Web Architectures",
    excerpt: "Exploring why local state, offline synchronization, and edge computing are making modern web applications feel completely instant.",
    category: "Tech",
    date: "June 18, 2026",
    readTime: "7 min read",
    views: 1530,
    initialLikes: 145,
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=800&auto=format&fit=crop",
    author: {
      name: "Elena Rostova",
      role: "Principal Systems Engineer",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop"
    },
    content: [
      "Why does a local desktop application feel so much smoother than a standard web app? The secret is zero network round-trips for basic user inputs. Local-First architecture flips the client-server model by making local storage the source of truth, and asynchronously syncing to the cloud behind the scenes.",
      "In this deep dive, we break down CRDTs (Conflict-free Replicated Data Types), client-side SQLite integration, and optimistic updates. When users no longer have to stare at loading spinners, their relationship with the tool changes entirely—it feels extensions of their own hands.",
      "We will also review practical production implementations, trade-offs in offline data-merging, and how companies are delivering native-speed experiences directly through a standard web browser."
    ]
  },
  {
    id: "post-4",
    title: "Cultivating Focus in a Hyper-Connected World",
    excerpt: "Practical philosophies and daily rituals to protect your cognitive bandwidth from infinite scrolls and constant pings.",
    category: "Life",
    date: "June 12, 2026",
    readTime: "6 min read",
    views: 1105,
    initialLikes: 98,
    image: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?q=80&w=800&auto=format&fit=crop",
    author: {
      name: "Julian Sterling",
      role: "Human Potential Writer",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop"
    },
    content: [
      "Our brains did not evolve to process thousands of visual notifications, real-time news alerts, and algorithmic feedback loops daily. The modern workspace is a minefield of distractions, resulting in shallow focus and chronic cognitive fatigue.",
      "Reclaiming deep work requires more than just self-discipline; it requires aggressive architectural barriers. We must design our physical environment and our digital screens to support uninterrupted mental flows.",
      "This essay outlines practical habits: the '90-minute digital block', the intentional morning offline buffer, and the philosophy of monotasking. By building friction into distracting workflows, we can restore our mind's natural capacity for deep, quiet exploration."
    ]
  },
  {
    id: "post-5",
    title: "Aesthetic Minimalism: Less is Truly More",
    excerpt: "An analysis of classic Braun physical products and modern software interfaces that stand the test of time through simplicity.",
    category: "Design",
    date: "June 05, 2026",
    readTime: "5 min read",
    views: 840,
    initialLikes: 76,
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=800&auto=format&fit=crop",
    author: {
      name: "Marcus Vance",
      role: "Lead Visual Craft",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop"
    },
    content: [
      "Dieter Rams famous ten principles of good design culminate in the elegant thesis: 'Less, but better.' But how do we apply physical product philosophies to the highly fluid, interactive world of software design?",
      "Good design is unobtrusive, honest, and long-lasting. It avoids superficial decorations that will look dated within a year. Instead, it relies on mathematical spacing systems, balanced visual hierarchies, and a restrained color palette.",
      "In this analysis, we look at several software design systems that have maintained their elegance for over a decade by rejecting fleeting trends and embracing classic Swiss typographic principles."
    ]
  },
  {
    id: "post-6",
    title: "The Philosophy of Digital Slow Living",
    excerpt: "How stepping back from constant real-time notifications helps engineers and creators produce deeper, more meaningful work.",
    category: "Life",
    date: "May 28, 2026",
    readTime: "8 min read",
    views: 1680,
    initialLikes: 192,
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=800&auto=format&fit=crop",
    author: {
      name: "Julian Sterling",
      role: "Human Potential Writer",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop"
    },
    content: [
      "The tech industry values velocity above all else. Daily standups, continuous deployments, instant messaging, and immediate responses. But is this relentless speed actual progress, or are we confusing movement with deep direction?",
      "Slow living does not mean being unproductive. On the contrary, it is about shifting focus from transaction count to transaction quality. It is the realization that the most impactful solutions are rarely born in an environment of chaotic urgency.",
      "We discuss the benefits of slow communication, the power of written long-form proposals over endless sync meetings, and how to negotiate healthy boundaries with teams that operate on perpetual alert status."
    ]
  }
];

export default function App() {
  // --- Dark Mode State ---
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("theme");
      return saved === "dark" || (!saved && window.matchMedia("(prefers-color-scheme: dark)").matches);
    }
    return false;
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  // --- UI States ---
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<"All" | "Tech" | "Design" | "Life">("All");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  
  // Modal / Detail view state
  const [activePost, setActivePost] = useState<BlogPost | null>(null);
  
  // Interactive Stats & Interactions (Saved Locally)
  const [likedPosts, setLikedPosts] = useState<Record<string, boolean>>(() => {
    const saved = localStorage.getItem("liked_posts");
    return saved ? JSON.parse(saved) : {};
  });
  const [bookmarkedPosts, setBookmarkedPosts] = useState<Record<string, boolean>>(() => {
    const saved = localStorage.getItem("bookmarked_posts");
    return saved ? JSON.parse(saved) : {};
  });
  const [postLikes, setPostLikes] = useState<Record<string, number>>(() => {
    const saved = localStorage.getItem("post_likes_count");
    if (saved) return JSON.parse(saved);
    // Initialize with default likes
    const initial: Record<string, number> = {};
    SAMPLE_POSTS.forEach(p => {
      initial[p.id] = p.initialLikes;
    });
    return initial;
  });
  
  // Local Comments system for dynamic engagement
  const [comments, setComments] = useState<Record<string, Comment[]>>(() => {
    const saved = localStorage.getItem("post_comments");
    if (saved) return JSON.parse(saved);
    // Seed with a few elegant default comments
    const initial: Record<string, Comment[]> = {
      "post-1": [
        { id: "c1", author: "Sarah Jenkins", content: "This is a beautifully framed perspective. Context preservation is truly the hardest part of multi-agent UI.", timestamp: "2 hours ago" },
        { id: "c2", author: "David K.", content: "Fully agree! The dynamic viewport that expands according to user thoughts is an incredible design challenge.", timestamp: "1 day ago" }
      ],
      "post-2": [
        { id: "c3", author: "Liam O'Connor", content: "Dieter Rams would approve of this article. True minimalism is the ultimate form of digital sophistication.", timestamp: "4 hours ago" }
      ]
    };
    return initial;
  });

  // Newsletter states
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);

  // Contact Form states
  const [contactForm, setContactForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [contactSubmitted, setContactSubmitted] = useState(false);

  // Monitor Scroll for Back-To-Top and Nav shadow
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      setShowScrollTop(window.scrollY > 400);
      
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      } else {
        setScrollProgress(0);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setScrollProgress(0);
  }, [activePost]);

  // Filter posts based on category & search query
  const filteredPosts = useMemo(() => {
    return SAMPLE_POSTS.filter(post => {
      const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
      const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            post.author.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  // Handle Like Action
  const toggleLike = (postId: string) => {
    const isLiked = likedPosts[postId];
    const newLiked = { ...likedPosts, [postId]: !isLiked };
    setLikedPosts(newLiked);
    localStorage.setItem("liked_posts", JSON.stringify(newLiked));

    const newLikesCount = {
      ...postLikes,
      [postId]: (postLikes[postId] || 0) + (isLiked ? -1 : 1)
    };
    setPostLikes(newLikesCount);
    localStorage.setItem("post_likes_count", JSON.stringify(newLikesCount));
  };

  // Handle Bookmark Action
  const toggleBookmark = (postId: string) => {
    const isBookmarked = bookmarkedPosts[postId];
    const newBookmarked = { ...bookmarkedPosts, [postId]: !isBookmarked };
    setBookmarkedPosts(newBookmarked);
    localStorage.setItem("bookmarked_posts", JSON.stringify(newBookmarked));
  };

  // Handle Comment Submission
  const [newCommentName, setNewCommentName] = useState("");
  const [newCommentText, setNewCommentText] = useState("");
  
  const handleAddComment = (postId: string, e: FormEvent) => {
    e.preventDefault();
    if (!newCommentName.trim() || !newCommentText.trim()) return;

    const newComment: Comment = {
      id: `comment-${Date.now()}`,
      author: newCommentName.trim(),
      content: newCommentText.trim(),
      timestamp: "Just now"
    };

    const updatedComments = {
      ...comments,
      [postId]: [newComment, ...(comments[postId] || [])]
    };
    setComments(updatedComments);
    localStorage.setItem("post_comments", JSON.stringify(updatedComments));

    setNewCommentName("");
    setNewCommentText("");
  };

  // Handle Newsletter Form Submit
  const handleNewsletterSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterSubmitted(true);
    setTimeout(() => {
      setNewsletterEmail("");
    }, 4000);
  };

  // Handle Contact Form Submit
  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!contactForm.name.trim() || !contactForm.email.trim() || !contactForm.message.trim()) return;
    setContactSubmitted(true);
  };

  // Smooth scroll helper
  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Handle modal scroll progress calculation
  const handleModalScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const target = e.currentTarget;
    const totalHeight = target.scrollHeight - target.clientHeight;
    if (totalHeight > 0) {
      setScrollProgress((target.scrollTop / totalHeight) * 100);
    } else {
      setScrollProgress(0);
    }
  };

  return (
    <div className={`min-h-screen bg-slate-50 text-slate-900 dark:bg-zinc-950 dark:text-zinc-100 font-sans antialiased transition-colors duration-300`}>
      
      {/* --- Navigation Bar --- */}
      <nav
        id="navbar"
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md shadow-sm border-b border-slate-200/50 dark:border-zinc-800/50 py-4"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <button
            onClick={() => scrollToSection("home")}
            className="font-display font-bold text-2xl tracking-tight text-slate-900 dark:text-white cursor-pointer group flex items-center gap-2"
          >
            <span className="bg-slate-900 text-white dark:bg-white dark:text-slate-900 px-2 py-0.5 rounded-sm font-mono text-xl">A</span>
            <span className="group-hover:translate-x-0.5 transition-transform duration-200">AETHER</span>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToSection("home")} className="font-medium text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-white transition-colors duration-200 cursor-pointer">
              Home
            </button>
            <button onClick={() => scrollToSection("blog")} className="font-medium text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-white transition-colors duration-200 cursor-pointer">
              Blog
            </button>
            <button onClick={() => scrollToSection("about")} className="font-medium text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-white transition-colors duration-200 cursor-pointer">
              About
            </button>
            <button onClick={() => scrollToSection("contact")} className="font-medium text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-white transition-colors duration-200 cursor-pointer">
              Contact
            </button>
          </div>

          <div className="flex items-center gap-4">
            {/* Dark Mode Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full border border-slate-200 dark:border-zinc-800 hover:bg-slate-100 dark:hover:bg-zinc-900 transition-all duration-200 cursor-pointer text-slate-600 dark:text-zinc-300"
              aria-label="Toggle Theme"
              id="theme-toggle-btn"
            >
              {darkMode ? <Sun size={18} className="text-amber-400" /> : <Moon size={18} />}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 md:hidden rounded-full border border-slate-200 dark:border-zinc-800 hover:bg-slate-100 dark:hover:bg-zinc-900 transition-colors duration-200 text-slate-600 dark:text-zinc-300 cursor-pointer"
              aria-label="Toggle Menu"
              id="mobile-menu-btn"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Reading Progress Bar indicator */}
        <div className="absolute bottom-0 left-0 w-full h-[3px] bg-slate-100/30 dark:bg-zinc-800/20 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 dark:from-indigo-400 dark:via-purple-400 dark:to-pink-400 transition-all duration-75 ease-out"
            style={{ width: `${scrollProgress}%` }}
          ></div>
        </div>
      </nav>

      {/* --- Mobile Navigation Drawer --- */}
      {mobileMenuOpen && (
        <div id="mobile-drawer" className="fixed inset-0 z-50 bg-white dark:bg-zinc-950 md:hidden flex flex-col justify-between p-6 h-screen w-screen overflow-y-auto animate-in fade-in slide-in-from-right duration-300">
          <div>
            {/* Drawer Header */}
            <div className="flex justify-between items-center pb-6 border-b border-slate-100 dark:border-zinc-900">
              <button
                onClick={() => scrollToSection("home")}
                className="font-display font-bold text-2xl tracking-tight text-slate-900 dark:text-white cursor-pointer flex items-center gap-2"
              >
                <span className="bg-slate-900 text-white dark:bg-white dark:text-slate-900 px-2 py-0.5 rounded-sm font-mono text-lg">A</span>
                <span>AETHER</span>
              </button>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2.5 rounded-full border border-slate-200 dark:border-zinc-800 hover:bg-slate-100 dark:hover:bg-zinc-900 text-slate-600 dark:text-zinc-300 cursor-pointer min-w-[44px] min-h-[44px] flex items-center justify-center"
                aria-label="Close Menu"
              >
                <X size={20} />
              </button>
            </div>

            {/* Navigation Menu Links */}
            <div className="flex flex-col gap-2 mt-8">
              <button
                onClick={() => scrollToSection("home")}
                className="flex items-center gap-4 text-left font-display font-semibold text-2xl py-3.5 px-4 rounded-xl hover:bg-slate-50 dark:hover:bg-zinc-900 text-slate-800 dark:text-white transition-all duration-200 cursor-pointer"
              >
                <span className="text-xs font-mono text-slate-400">01</span>
                <span>Home Portal</span>
              </button>
              <button
                onClick={() => scrollToSection("blog")}
                className="flex items-center gap-4 text-left font-display font-semibold text-2xl py-3.5 px-4 rounded-xl hover:bg-slate-50 dark:hover:bg-zinc-900 text-slate-800 dark:text-white transition-all duration-200 cursor-pointer"
              >
                <span className="text-xs font-mono text-slate-400">02</span>
                <span>Featured Essays</span>
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className="flex items-center gap-4 text-left font-display font-semibold text-2xl py-3.5 px-4 rounded-xl hover:bg-slate-50 dark:hover:bg-zinc-900 text-slate-800 dark:text-white transition-all duration-200 cursor-pointer"
              >
                <span className="text-xs font-mono text-slate-400">03</span>
                <span>About aria chen</span>
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="flex items-center gap-4 text-left font-display font-semibold text-2xl py-3.5 px-4 rounded-xl hover:bg-slate-50 dark:hover:bg-zinc-900 text-slate-800 dark:text-white transition-all duration-200 cursor-pointer"
              >
                <span className="text-xs font-mono text-slate-400">04</span>
                <span>Direct Channel</span>
              </button>
            </div>
          </div>

          {/* Drawer Footer Actions */}
          <div className="pt-6 border-t border-slate-100 dark:border-zinc-900 space-y-6">
            {/* Quick Dark Mode inside Drawer */}
            <div className="flex justify-between items-center p-4 bg-slate-50 dark:bg-zinc-900/50 rounded-2xl border border-slate-100 dark:border-zinc-800/40">
              <div className="flex items-center gap-3">
                {darkMode ? (
                  <Moon className="text-indigo-400" size={18} />
                ) : (
                  <Sun className="text-amber-500" size={18} />
                )}
                <span className="text-sm font-medium text-slate-700 dark:text-zinc-300">
                  {darkMode ? "Dark Mode Active" : "Light Mode Active"}
                </span>
              </div>
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="text-xs font-mono font-bold uppercase tracking-wider px-3 py-1.5 rounded-lg bg-slate-200 hover:bg-slate-300 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-slate-800 dark:text-white transition-colors cursor-pointer"
              >
                Toggle
              </button>
            </div>

            {/* Social handles */}
            <div className="flex flex-col gap-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-zinc-500">Social Channels</p>
              <div className="flex gap-2.5">
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="flex-1 py-3 px-4 rounded-xl border border-slate-200 dark:border-zinc-800 text-slate-700 dark:text-zinc-300 hover:text-slate-900 dark:hover:text-white flex items-center justify-center gap-2 text-sm font-medium bg-slate-50/50 dark:bg-zinc-900/20" aria-label="GitHub">
                  <Github size={16} />
                  <span>GitHub</span>
                </a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="flex-1 py-3 px-4 rounded-xl border border-slate-200 dark:border-zinc-800 text-slate-700 dark:text-zinc-300 hover:text-slate-900 dark:hover:text-white flex items-center justify-center gap-2 text-sm font-medium bg-slate-50/50 dark:bg-zinc-900/20" aria-label="Twitter">
                  <Twitter size={16} />
                  <span>Twitter</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* --- Hero Section --- */}
      <section
        id="home"
        className="relative pt-36 pb-20 md:pt-48 md:pb-28 overflow-hidden bg-gradient-to-b from-slate-100 via-white to-slate-50 dark:from-zinc-900 dark:via-zinc-950 dark:to-zinc-950 border-b border-slate-200/50 dark:border-zinc-900"
      >
        <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] dark:bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-60"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col items-center text-center">
          
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-200/50 dark:bg-zinc-900 border border-slate-300/30 dark:border-zinc-800/50 text-xs font-mono text-slate-600 dark:text-zinc-400 mb-8 animate-fade-in">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
            Fresh Perspectives Published Weekly
          </div>

          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-slate-900 dark:text-white max-w-4xl leading-tight">
            Exploring the frontiers of <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 dark:from-indigo-400 dark:to-pink-400">design, tech,</span> and slow living.
          </h1>

          <p className="mt-6 text-lg md:text-xl text-slate-600 dark:text-zinc-400 max-w-2xl leading-relaxed">
            Thoughtful write-ups exploring minimalist UI interfaces, modern tech stacks, and daily focus systems built for creative software developers.
          </p>

          {/* Interactive Newsletter Card */}
          <div className="mt-10 w-full max-w-md">
            {!newsletterSubmitted ? (
              <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-2.5 p-1.5 bg-white dark:bg-zinc-900 rounded-xl shadow-lg border border-slate-200/50 dark:border-zinc-800">
                <input
                  type="email"
                  required
                  placeholder="Enter your email address"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="flex-1 px-4 py-3 text-sm rounded-lg bg-transparent border-0 focus:ring-0 outline-none text-slate-800 dark:text-zinc-200 placeholder-slate-400"
                />
                <button
                  type="submit"
                  className="px-6 py-3 bg-slate-900 hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-zinc-100 text-white text-sm font-semibold rounded-lg transition-all duration-200 flex items-center justify-center gap-2 group cursor-pointer"
                >
                  Subscribe
                  <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
                </button>
              </form>
            ) : (
              <div className="p-4 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/50 rounded-xl text-center flex items-center justify-center gap-3 text-emerald-800 dark:text-emerald-400 animate-in zoom-in-95 duration-300">
                <CheckCircle size={18} />
                <span className="font-medium text-sm">Welcome! You've successfully subscribed to the journal.</span>
              </div>
            )}
            <p className="mt-3 text-xs text-slate-400 dark:text-zinc-500">
              Zero spam. Unsubscribe anytime with a single click.
            </p>
          </div>
        </div>
      </section>

      {/* --- Main Blog Dashboard Section --- */}
      <section id="blog" className="py-16 sm:py-24 max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
          <div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
              Featured Articles
            </h2>
            <p className="mt-2 text-slate-500 dark:text-zinc-400">
              Dive deep into modular design, cognitive rituals, and local systems.
            </p>
          </div>

          {/* Interactive Search Bar */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-zinc-500" size={18} />
            <input
              type="text"
              placeholder="Search articles, tags, authors..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-sm focus:border-slate-400 dark:focus:border-zinc-700 outline-none text-slate-800 dark:text-zinc-100 transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-zinc-200 text-xs"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-2 mb-10 border-b border-slate-200/60 dark:border-zinc-900 pb-5 overflow-x-auto no-scrollbar -mx-6 px-6 sm:mx-0 sm:px-0 flex-nowrap sm:flex-wrap">
          {(["All", "Tech", "Design", "Life"] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`flex-shrink-0 px-4 py-2 sm:py-1.5 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer min-h-[40px] flex items-center justify-center ${
                selectedCategory === cat
                  ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                  : "bg-slate-100 hover:bg-slate-200/70 text-slate-600 dark:bg-zinc-900 dark:hover:bg-zinc-800/80 dark:text-zinc-400"
              }`}
            >
              {cat}
            </button>
          ))}
          <span className="ml-auto text-xs font-mono text-slate-400 dark:text-zinc-500 hidden sm:inline flex-shrink-0">
            Showing {filteredPosts.length} of {SAMPLE_POSTS.length} posts
          </span>
        </div>

        {/* Grid of Blog Cards */}
        {filteredPosts.length > 0 ? (
          <div className="space-y-16">
            {/* Featured Post Card (Hero Layout) */}
            {selectedCategory === "All" && !searchQuery && (
              (() => {
                const heroPost = SAMPLE_POSTS[0];
                const isLiked = likedPosts[heroPost.id];
                const isBookmarked = bookmarkedPosts[heroPost.id];
                const likes = postLikes[heroPost.id] || 0;
                return (
                  <div
                    className="group bg-white dark:bg-zinc-900 rounded-3xl overflow-hidden border border-slate-200/60 dark:border-zinc-800/80 grid grid-cols-1 lg:grid-cols-12 gap-0 hover:shadow-[0_30px_60px_rgba(0,0,0,0.04)] dark:hover:shadow-[0_30px_60px_rgba(0,0,0,0.35)] transition-all duration-500 transform hover:-translate-y-1.5"
                    id={`hero-article-${heroPost.id}`}
                  >
                    {/* Left/Top Cover Image */}
                    <div className="lg:col-span-7 relative overflow-hidden aspect-video lg:aspect-auto min-h-[280px] sm:min-h-[350px] lg:min-h-[460px] bg-slate-100 dark:bg-zinc-950">
                      <img
                        src={heroPost.image}
                        alt={heroPost.title}
                        className="object-cover w-full h-full group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                      />
                      <span className="absolute top-6 left-6 inline-flex px-3 py-1.5 rounded-lg text-xs font-bold font-mono uppercase bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-md tracking-wider">
                        Editor's Pick
                      </span>
                    </div>

                    {/* Right/Bottom Content Area */}
                    <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between">
                      <div>
                        {/* Meta Category & Stats */}
                        <div className="flex items-center gap-4 text-xs font-mono text-slate-400 dark:text-zinc-500 mb-4">
                          <span className="px-2.5 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 font-semibold text-[10px] uppercase tracking-wider">
                            {heroPost.category}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar size={12} />
                            {heroPost.date}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock size={12} />
                            {heroPost.readTime}
                          </span>
                        </div>

                        {/* Title */}
                        <h3
                          onClick={() => setActivePost(heroPost)}
                          className="font-display font-bold text-2xl sm:text-3xl lg:text-3xl xl:text-4xl text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors duration-200 cursor-pointer leading-tight"
                        >
                          {heroPost.title}
                        </h3>

                        {/* Excerpt */}
                        <p className="mt-4 text-slate-500 dark:text-zinc-400 leading-relaxed text-sm sm:text-base">
                          {heroPost.excerpt}
                        </p>
                      </div>

                      {/* Footer Row: Author Info & Interactive Elements */}
                      <div className="mt-8 pt-6 border-t border-slate-100 dark:border-zinc-800/80 flex flex-wrap items-center justify-between gap-4">
                        {/* Author Card */}
                        <div className="flex items-center gap-3">
                          <img
                            src={heroPost.author.avatar}
                            alt={heroPost.author.name}
                            className="w-10 h-10 rounded-full object-cover ring-2 ring-slate-100 dark:ring-zinc-800"
                          />
                          <div>
                            <p className="text-xs font-bold text-slate-800 dark:text-zinc-200 leading-none">
                              {heroPost.author.name}
                            </p>
                            <p className="text-[10px] text-slate-400 dark:text-zinc-500 mt-1">
                              {heroPost.author.role}
                            </p>
                          </div>
                        </div>

                        {/* Interactive Elements */}
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => toggleLike(heroPost.id)}
                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-zinc-800 transition-all cursor-pointer ${
                              isLiked ? "text-rose-500 font-semibold" : "text-slate-400 dark:text-zinc-500"
                            }`}
                          >
                            <Heart size={14} fill={isLiked ? "currentColor" : "none"} />
                            <span className="text-xs font-semibold">{likes}</span>
                          </button>

                          <button
                            onClick={() => toggleBookmark(heroPost.id)}
                            className={`p-2 rounded-full hover:bg-slate-100 dark:hover:bg-zinc-800 transition-all cursor-pointer ${
                              isBookmarked ? "text-indigo-500" : "text-slate-400 dark:text-zinc-500"
                            }`}
                          >
                            <Bookmark size={14} fill={isBookmarked ? "currentColor" : "none"} />
                          </button>

                          <button
                            onClick={() => setActivePost(heroPost)}
                            className="ml-1 px-4 py-2 bg-slate-900 hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-zinc-100 text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1 group/btn cursor-pointer"
                          >
                            Read Article
                            <ArrowUpRight size={14} className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })()
            )}

            {/* Regular Grid for standard posts */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {(selectedCategory === "All" && !searchQuery ? filteredPosts.slice(1) : filteredPosts).map((post) => {
                const isLiked = likedPosts[post.id];
                const isBookmarked = bookmarkedPosts[post.id];
                const likes = postLikes[post.id] || 0;

                return (
                  <article
                    key={post.id}
                    className="group bg-white dark:bg-zinc-900 rounded-2xl overflow-hidden border border-slate-200/60 dark:border-zinc-800/80 flex flex-col h-full hover:shadow-[0_20px_50px_rgba(0,0,0,0.03)] dark:hover:shadow-[0_20px_50px_rgba(0,0,0,0.35)] hover:-translate-y-1.5 transition-all duration-300"
                    id={`article-card-${post.id}`}
                  >
                    {/* Article Cover Image */}
                    <div className="relative overflow-hidden aspect-video bg-slate-100 dark:bg-zinc-950">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="object-cover w-full h-full group-hover:scale-[1.04] transition-transform duration-500 ease-out"
                      />
                      {/* Category pill */}
                      <span className="absolute top-4 left-4 inline-flex px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-white/95 dark:bg-zinc-900/95 text-slate-900 dark:text-white backdrop-blur-sm shadow-sm border border-slate-100 dark:border-zinc-800/60">
                        {post.category}
                      </span>
                    </div>

                    {/* Body Content */}
                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        {/* Meta information row */}
                        <div className="flex items-center gap-4 text-xs font-mono text-slate-400 dark:text-zinc-500 mb-3">
                          <span className="flex items-center gap-1">
                            <Calendar size={12} />
                            {post.date}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock size={12} />
                            {post.readTime}
                          </span>
                        </div>

                        {/* Main Title */}
                        <h3
                          onClick={() => setActivePost(post)}
                          className="font-display font-bold text-xl text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors duration-200 cursor-pointer line-clamp-2 leading-snug"
                        >
                          {post.title}
                        </h3>

                        {/* Short Excerpt */}
                        <p className="mt-3 text-sm text-slate-500 dark:text-zinc-400 line-clamp-3 leading-relaxed">
                          {post.excerpt}
                        </p>
                      </div>

                      {/* Footer Row: Author & Actions */}
                      <div className="mt-6 pt-5 border-t border-slate-100 dark:border-zinc-800/80 flex items-center justify-between">
                        {/* Author Info */}
                        <div className="flex items-center gap-3">
                          <img
                            src={post.author.avatar}
                            alt={post.author.name}
                            className="w-8 h-8 rounded-full object-cover ring-2 ring-slate-100 dark:ring-zinc-800"
                          />
                          <div>
                            <p className="text-xs font-semibold text-slate-800 dark:text-zinc-200 leading-none">
                              {post.author.name}
                            </p>
                            <p className="text-[10px] text-slate-400 dark:text-zinc-500 mt-0.5">
                              {post.author.role}
                            </p>
                          </div>
                        </div>

                        {/* Micro-interaction icons */}
                        <div className="flex items-center gap-2">
                          {/* Like button */}
                          <button
                            onClick={() => toggleLike(post.id)}
                            className={`flex items-center gap-1 px-2 py-1 rounded-full hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer ${
                              isLiked ? "text-rose-500 font-semibold" : "text-slate-400 dark:text-zinc-500"
                            }`}
                            title="Like article"
                          >
                            <Heart size={14} fill={isLiked ? "currentColor" : "none"} />
                            <span className="text-xs font-semibold">{likes}</span>
                          </button>

                          {/* Bookmark button */}
                          <button
                            onClick={() => toggleBookmark(post.id)}
                            className={`p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer ${
                              isBookmarked ? "text-indigo-500" : "text-slate-400 dark:text-zinc-500"
                            }`}
                            title="Bookmark article"
                          >
                            <Bookmark size={14} fill={isBookmarked ? "currentColor" : "none"} />
                          </button>

                          {/* Read full post link */}
                          <button
                            onClick={() => setActivePost(post)}
                            className="p-1.5 rounded-full text-slate-400 dark:text-zinc-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-zinc-800 transition-all cursor-pointer"
                            title="Read full article"
                          >
                            <ArrowUpRight size={16} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="py-20 text-center border border-dashed border-slate-200 dark:border-zinc-800 rounded-2xl">
            <p className="text-slate-500 dark:text-zinc-400 text-lg">
              No articles found matching your criteria.
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
              }}
              className="mt-4 px-4 py-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>

      {/* --- Full Post Detail Overlay Modal --- */}
      {activePost && (
        <div
          onScroll={handleModalScroll}
          className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/40 dark:bg-black/70 backdrop-blur-sm flex justify-center items-start p-0 sm:p-6 animate-in fade-in duration-200"
        >
          <div className="bg-white dark:bg-zinc-900 w-full max-w-3xl rounded-none sm:rounded-2xl overflow-hidden shadow-2xl min-h-screen sm:min-h-0 sm:my-8 border-0 sm:border border-slate-200/50 dark:border-zinc-800 animate-in zoom-in-95 slide-in-from-bottom-10 duration-300">
            
            {/* Header / Cover Hero */}
            <div className="relative aspect-video bg-slate-900">
              <img
                src={activePost.image}
                alt={activePost.title}
                className="object-cover w-full h-full opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>
              
              {/* Floating Back Button */}
              <button
                onClick={() => setActivePost(null)}
                className="absolute top-4 right-4 p-3 rounded-full bg-black/60 text-white backdrop-blur-md hover:bg-black/80 transition-colors cursor-pointer min-w-[44px] min-h-[44px] flex items-center justify-center z-10"
                aria-label="Close modal"
              >
                <X size={20} />
              </button>

              <div className="absolute bottom-6 left-6 right-6">
                <span className="inline-block px-2.5 py-1 rounded-md text-xs font-bold bg-white text-slate-900 mb-3">
                  {activePost.category}
                </span>
                <h1 className="font-display font-bold text-xl sm:text-2xl md:text-4xl text-white tracking-tight leading-tight">
                  {activePost.title}
                </h1>
              </div>
            </div>

            {/* Post Metadata Strip */}
            <div className="px-6 md:px-8 py-4 bg-slate-50 dark:bg-zinc-900/60 border-b border-slate-100 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <img
                  src={activePost.author.avatar}
                  alt={activePost.author.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <p className="text-sm font-semibold text-slate-800 dark:text-zinc-200">
                    {activePost.author.name}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-zinc-500">
                    {activePost.author.role}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 text-xs font-mono text-slate-500 dark:text-zinc-400">
                <span className="flex items-center gap-1">
                  <Calendar size={13} />
                  {activePost.date}
                </span>
                <span className="flex items-center gap-1">
                  <Clock size={13} />
                  {activePost.readTime}
                </span>
                <span className="flex items-center gap-1">
                  <Eye size={13} />
                  {activePost.views + 1} views
                </span>
              </div>
            </div>

            {/* Rich Content Area */}
            <div className="px-6 md:px-8 py-8 prose dark:prose-invert max-w-none border-b border-slate-100 dark:border-zinc-800">
              {activePost.content.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-slate-700 dark:text-zinc-300 text-base md:text-lg leading-relaxed mb-6"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Dynamic Interactive Panel (Likes & Bookmark) */}
            <div className="px-6 md:px-8 py-4 flex items-center justify-between bg-slate-50/50 dark:bg-zinc-900/30">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => toggleLike(activePost.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-semibold transition-all cursor-pointer ${
                    likedPosts[activePost.id]
                      ? "bg-rose-50 border-rose-200 text-rose-500 dark:bg-rose-950/20 dark:border-rose-900/50"
                      : "bg-white border-slate-200 dark:bg-zinc-900 dark:border-zinc-800 text-slate-600 dark:text-zinc-400 hover:bg-slate-50"
                  }`}
                >
                  <Heart size={16} fill={likedPosts[activePost.id] ? "currentColor" : "none"} />
                  <span>{postLikes[activePost.id]} Likes</span>
                </button>

                <button
                  onClick={() => toggleBookmark(activePost.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-semibold transition-all cursor-pointer ${
                    bookmarkedPosts[activePost.id]
                      ? "bg-indigo-50 border-indigo-200 text-indigo-500 dark:bg-indigo-950/20 dark:border-indigo-900/50"
                      : "bg-white border-slate-200 dark:bg-zinc-900 dark:border-zinc-800 text-slate-600 dark:text-zinc-400 hover:bg-slate-50"
                  }`}
                >
                  <Bookmark size={16} fill={bookmarkedPosts[activePost.id] ? "currentColor" : "none"} />
                  <span>{bookmarkedPosts[activePost.id] ? "Saved" : "Save Post"}</span>
                </button>
              </div>

              <button
                onClick={() => setActivePost(null)}
                className="px-5 py-2.5 rounded-xl border border-slate-200 dark:border-zinc-800 text-sm font-semibold text-slate-500 hover:text-slate-800 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-zinc-800 cursor-pointer min-h-[44px] inline-flex items-center justify-center transition-colors"
              >
                Close Article
              </button>
            </div>

            {/* Interactive Comment Segment */}
            <div className="px-6 md:px-8 py-8 bg-slate-50 dark:bg-zinc-900/40 border-t border-slate-100 dark:border-zinc-800/80">
              <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                <MessageSquare size={18} />
                Discussion ({comments[activePost.id]?.length || 0})
              </h3>

              {/* Add Comment Form */}
              <form onSubmit={(e) => handleAddComment(activePost.id, e)} className="mb-8 flex flex-col gap-3">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="relative">
                    <User className="absolute left-3 top-3.5 text-slate-400" size={14} />
                    <input
                      type="text"
                      required
                      placeholder="Your name"
                      value={newCommentName}
                      onChange={(e) => setNewCommentName(e.target.value)}
                      className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-sm focus:border-slate-400 outline-none text-slate-800 dark:text-zinc-100"
                    />
                  </div>
                </div>

                <div className="relative">
                  <textarea
                    required
                    rows={3}
                    placeholder="Add your thoughts or join the conversation..."
                    value={newCommentText}
                    onChange={(e) => setNewCommentText(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-sm focus:border-slate-400 outline-none text-slate-800 dark:text-zinc-100 resize-none"
                  ></textarea>
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-zinc-100 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                  >
                    Post Comment
                  </button>
                </div>
              </form>

              {/* Comments Feed */}
              <div className="space-y-4 max-h-60 overflow-y-auto pr-2">
                {comments[activePost.id] && comments[activePost.id].length > 0 ? (
                  comments[activePost.id].map((comm) => (
                    <div key={comm.id} className="p-4 bg-white dark:bg-zinc-900 rounded-xl border border-slate-200/50 dark:border-zinc-800/80">
                      <div className="flex justify-between items-center mb-1.5">
                        <span className="text-sm font-semibold text-slate-800 dark:text-zinc-200">{comm.author}</span>
                        <span className="text-[10px] font-mono text-slate-400 dark:text-zinc-500">{comm.timestamp}</span>
                      </div>
                      <p className="text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">
                        {comm.content}
                      </p>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-slate-400 dark:text-zinc-500 italic text-center py-4">
                    No comments yet. Start the conversation!
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* --- About Section --- */}
      <section
        id="about"
        className="py-16 sm:py-24 bg-white dark:bg-zinc-900/40 border-y border-slate-200/50 dark:border-zinc-900/60"
      >
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Visual Grid Column */}
          <div className="lg:col-span-5 relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500 to-pink-500 rounded-2xl transform rotate-3 scale-102 opacity-10 dark:opacity-20"></div>
            <div className="relative bg-slate-100 dark:bg-zinc-950 aspect-[16/10] sm:aspect-[4/5] rounded-2xl overflow-hidden shadow-xl border border-slate-200/50 dark:border-zinc-800">
               <img
                src="https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?q=80&w=800&auto=format&fit=crop"
                alt="Aether Journal Editor Profile"
                className="object-cover w-full h-full grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
          </div>

          {/* Narrative Grid Column */}
          <div className="lg:col-span-7">
            <div className="inline-flex px-3 py-1 rounded-md text-xs font-bold font-mono bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-900/50 mb-4">
               MEET THE EDITOR
            </div>
            
            <h2 className="font-display text-3xl md:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
               Exploring intelligent systems and minimalist software design.
            </h2>

            <p className="mt-6 text-slate-600 dark:text-zinc-300 leading-relaxed text-lg">
               Hi, I’m John Doe. I’m a Tech & AI Enthusiast investigating the convergence of human creative intent, intelligent systems, and high-performance digital architectures.
            </p>

            <p className="mt-4 text-slate-600 dark:text-zinc-400 leading-relaxed">
               This space serves as a public digital logbook—a collection of architectural concepts, essays on technology, and software case studies designed for the modern practitioner who values clarity, depth, and quality.
            </p>

            {/* Quick stats board */}
            <div className="grid grid-cols-3 gap-6 mt-8 pt-8 border-t border-slate-100 dark:border-zinc-800/80">
              <div>
                <p className="text-3xl font-display font-bold text-slate-900 dark:text-white">12k+</p>
                <p className="text-xs text-slate-400 dark:text-zinc-500 mt-1 uppercase tracking-wider font-mono">Monthly Readers</p>
              </div>
              <div>
                <p className="text-3xl font-display font-bold text-slate-900 dark:text-white">150+</p>
                <p className="text-xs text-slate-400 dark:text-zinc-500 mt-1 uppercase tracking-wider font-mono">Published Essays</p>
              </div>
              <div>
                <p className="text-3xl font-display font-bold text-slate-900 dark:text-white">99.8%</p>
                <p className="text-xs text-slate-400 dark:text-zinc-500 mt-1 uppercase tracking-wider font-mono">Uptime focus</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* --- Contact Section --- */}
      <section id="contact" className="py-16 sm:py-24 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Contact Sidebar */}
          <div className="lg:col-span-5">
            <div className="inline-flex px-3 py-1 rounded-md text-xs font-bold font-mono bg-pink-50 dark:bg-pink-950/40 text-pink-600 dark:text-pink-400 border border-pink-100 dark:border-pink-900/50 mb-4">
               STAY IN TOUCH
            </div>
            
            <h2 className="font-display text-3xl md:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
               Have a proposal or want to collaborate?
            </h2>

            <p className="mt-4 text-slate-500 dark:text-zinc-400 leading-relaxed">
               Whether you want to discuss human-AI interfaces, pitch an editorial co-authoring idea, or simply send some local organic coffee recommendations—my digital door is always open.
            </p>

            {/* Interactive Info block */}
            <div className="mt-8 space-y-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-slate-100 dark:bg-zinc-900 text-slate-700 dark:text-zinc-300 rounded-xl">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-xs font-mono text-slate-400 dark:text-zinc-500">EMAIL ADDRESS</p>
                  <a href="mailto:hello@aetherjournal.com" className="text-sm font-semibold hover:underline text-slate-800 dark:text-white">
                    hello@aetherjournal.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="p-3 bg-slate-100 dark:bg-zinc-900 text-slate-700 dark:text-zinc-300 rounded-xl">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-xs font-mono text-slate-400 dark:text-zinc-500">EDITORIAL HEADQUARTERS</p>
                  <p className="text-sm font-semibold text-slate-800 dark:text-white">
                    Ekiti State, Nigeria
                  </p>
                </div>
              </div>
            </div>

            {/* Social Grid */}
            <div className="mt-10 pt-8 border-t border-slate-100 dark:border-zinc-800/80">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-zinc-500 mb-4">Follow the feed</p>
              <div className="flex gap-3">
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl border border-slate-200 dark:border-zinc-800 text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-zinc-900 transition-colors cursor-pointer" aria-label="GitHub">
                  <Github size={18} />
                </a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl border border-slate-200 dark:border-zinc-800 text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-zinc-900 transition-colors cursor-pointer" aria-label="Twitter">
                  <Twitter size={18} />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl border border-slate-200 dark:border-zinc-800 text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-zinc-900 transition-colors cursor-pointer" aria-label="LinkedIn">
                  <Linkedin size={18} />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-white dark:bg-zinc-900 rounded-2xl p-6 md:p-8 border border-slate-200/60 dark:border-zinc-800/80 shadow-md">
              {!contactSubmitted ? (
                <form onSubmit={handleContactSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-semibold text-slate-500 dark:text-zinc-400 uppercase tracking-wider mb-2">
                        Your Name
                      </label>
                      <input
                        type="text"
                        required
                        value={contactForm.name}
                        onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                        placeholder="Aria Chen"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-950 text-sm focus:border-slate-400 dark:focus:border-zinc-700 outline-none text-slate-800 dark:text-zinc-100 transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-500 dark:text-zinc-400 uppercase tracking-wider mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        value={contactForm.email}
                        onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                        placeholder="aria@example.com"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-950 text-sm focus:border-slate-400 dark:focus:border-zinc-700 outline-none text-slate-800 dark:text-zinc-100 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-500 dark:text-zinc-400 uppercase tracking-wider mb-2">
                      Subject
                    </label>
                    <input
                      type="text"
                      required
                      value={contactForm.subject}
                      onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                      placeholder="Collaboration opportunities or general feedback"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-950 text-sm focus:border-slate-400 dark:focus:border-zinc-700 outline-none text-slate-800 dark:text-zinc-100 transition-all"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <label className="block text-xs font-semibold text-slate-500 dark:text-zinc-400 uppercase tracking-wider">
                        Message Content
                      </label>
                      <span className="text-[10px] font-mono text-slate-400">
                        {contactForm.message.length}/1000 chars
                      </span>
                    </div>
                    <textarea
                      required
                      rows={5}
                      maxLength={1000}
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      placeholder="Detail your ideas, timelines, or thoughts here..."
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-950 text-sm focus:border-slate-400 dark:focus:border-zinc-700 outline-none text-slate-800 dark:text-zinc-100 transition-all resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-slate-900 hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-zinc-100 text-white font-semibold text-sm rounded-xl transition-all flex items-center justify-center gap-2 group cursor-pointer"
                  >
                    Send Message
                    <Send size={15} className="group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </form>
              ) : (
                <div className="py-12 text-center animate-in zoom-in-95 duration-300">
                  <div className="w-16 h-16 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle size={32} />
                  </div>
                  <h3 className="font-display font-bold text-2xl text-slate-900 dark:text-white">
                    Message Sent Successfully!
                  </h3>
                  <p className="mt-3 text-slate-500 dark:text-zinc-400 max-w-sm mx-auto">
                    Thank you, <span className="font-semibold text-slate-800 dark:text-zinc-200">{contactForm.name}</span>. We've registered your query regarding "{contactForm.subject}" and will respond to <span className="font-semibold text-slate-800 dark:text-zinc-200">{contactForm.email}</span> within 24 hours.
                  </p>
                  <button
                    onClick={() => {
                      setContactSubmitted(false);
                      setContactForm({ name: "", email: "", subject: "", message: "" });
                    }}
                    className="mt-8 px-6 py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-slate-800 dark:text-zinc-200 rounded-xl text-sm font-semibold transition-all cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              )}
            </div>
          </div>

        </div>
      </section>

      {/* --- Footer --- */}
      <footer className="bg-slate-900 dark:bg-zinc-950 text-slate-400 py-16 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">
          
          {/* Footer Logo Column */}
          <div className="md:col-span-1">
            <button
              onClick={() => scrollToSection("home")}
              className="font-display font-bold text-xl tracking-tight text-white cursor-pointer flex items-center gap-2 mb-4"
            >
              <span className="bg-white text-slate-900 px-2 py-0.5 rounded-sm font-mono text-base">A</span>
              AETHER
            </button>
            <p className="text-sm text-slate-500 leading-relaxed">
              Thoughtful articles investigating human design interfaces, systems, and local architectures.
            </p>
          </div>

          {/* Quick Links Column */}
          <div>
            <h4 className="text-white font-mono text-xs uppercase tracking-wider mb-4 font-bold">Quick Navigation</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button onClick={() => scrollToSection("home")} className="hover:text-white transition-colors cursor-pointer text-left">
                  Back to Top
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection("blog")} className="hover:text-white transition-colors cursor-pointer text-left">
                  Featured Essays
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection("about")} className="hover:text-white transition-colors cursor-pointer text-left">
                  Meet the Editor
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection("contact")} className="hover:text-white transition-colors cursor-pointer text-left">
                  Direct Channel
                </button>
              </li>
            </ul>
          </div>

          {/* Categories Columns */}
          <div>
            <h4 className="text-white font-mono text-xs uppercase tracking-wider mb-4 font-bold">Primary Columns</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  onClick={() => {
                    setSelectedCategory("Tech");
                    scrollToSection("blog");
                  }}
                  className="hover:text-white transition-colors cursor-pointer text-left flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-400"></span>
                  Tech Systems
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setSelectedCategory("Design");
                    scrollToSection("blog");
                  }}
                  className="hover:text-white transition-colors cursor-pointer text-left flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                  Visual Design
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setSelectedCategory("Life");
                    scrollToSection("blog");
                  }}
                  className="hover:text-white transition-colors cursor-pointer text-left flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-pink-400"></span>
                  Slow Living
                </button>
              </li>
            </ul>
          </div>

          {/* Mini Newsletter Footer Column */}
          <div>
            <h4 className="text-white font-mono text-xs uppercase tracking-wider mb-4 font-bold font-bold">Stay Updated</h4>
            <p className="text-xs text-slate-500 mb-3 leading-relaxed">
              Get an update once every two weeks about essays.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
              <input
                type="email"
                required
                placeholder="email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                className="flex-1 px-3 py-2 text-xs bg-slate-800 rounded-lg text-white border-0 outline-none"
              />
              <button
                type="submit"
                className="px-3 bg-white text-slate-900 rounded-lg cursor-pointer hover:bg-slate-100 transition-colors"
                title="Subscribe"
              >
                <ArrowRight size={14} />
              </button>
            </form>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-slate-800/60 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-600">
          <p>© 2026 Aether Journal. Built with premium interface guidelines.</p>
          <div className="flex gap-4">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-slate-400 transition-colors">Github Repo</a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-slate-400 transition-colors">Twitter Feed</a>
          </div>
        </div>
      </footer>

      {/* --- Floating Back To Top Button --- */}
      {showScrollTop && (
        <button
          onClick={() => scrollToSection("home")}
          className="fixed bottom-6 right-6 p-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-full shadow-lg border border-slate-800 dark:border-slate-200/50 hover:-translate-y-1 hover:shadow-xl transition-all duration-300 z-40 cursor-pointer animate-in fade-in zoom-in duration-300"
          aria-label="Back to top"
          id="scroll-to-top-btn"
        >
          <ChevronUp size={20} />
        </button>
      )}

    </div>
  );
}
