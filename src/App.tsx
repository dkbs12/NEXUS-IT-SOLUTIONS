import { BackgroundPaths } from "@/src/components/ui/background-paths";
import { 
  Cpu, 
  Shield, 
  Zap, 
  Cloud, 
  BarChart3, 
  Globe, 
  ChevronRight,
  CheckCircle2,
  Github,
  Twitter,
  Linkedin
} from "lucide-react";
import { motion } from "motion/react";

const FeatureCard = ({ icon: Icon, title, description, colorClass }: { icon: any, title: string, description: string, colorClass: string }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="p-8 rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-sm hover:shadow-xl hover:shadow-indigo-500/5 transition-all"
  >
    <div className={`w-12 h-12 rounded-2xl ${colorClass} flex items-center justify-center mb-6 shadow-lg shadow-current/10`}>
      <Icon className="w-6 h-6 text-white" />
    </div>
    <h3 className="text-xl font-bold mb-3 text-neutral-900 dark:text-white">{title}</h3>
    <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">{description}</p>
  </motion.div>
);

const SectionHeading = ({ badge, title, subtitle, badgeColor }: { badge: string, title: string, subtitle: string, badgeColor: string }) => (
  <div className="text-center mb-16">
    <span className={`px-4 py-1.5 rounded-full ${badgeColor} text-xs font-bold tracking-widest uppercase mb-4 inline-block`}>
      {badge}
    </span>
    <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-neutral-900 dark:text-white mb-6">
      {title}
    </h2>
    <p className="max-w-2xl mx-auto text-lg text-neutral-600 dark:text-neutral-400">
      {subtitle}
    </p>
  </div>
);

export default function App() {
  return (
    <div className="min-h-screen bg-white dark:bg-neutral-950 font-sans selection:bg-indigo-100 dark:selection:bg-indigo-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 border-b border-neutral-100 dark:border-neutral-900 bg-white/80 dark:bg-neutral-950/80 backdrop-blur-md">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-indigo-600 to-violet-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">NEXUS</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            {["Features", "Solutions", "Pricing", "About"].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className="text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
              >
                {item}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <button className="text-sm font-medium text-neutral-900 dark:text-white hover:text-indigo-600 transition-colors">Log in</button>
            <button className="px-5 py-2 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 text-white text-sm font-bold hover:opacity-90 transition-opacity shadow-lg shadow-indigo-500/20">
              Get Started
            </button>
          </div>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section id="hero">
          <BackgroundPaths 
            title="Nexus IT Infrastructure" 
            subtitle="The Future of Enterprise Computing"
          />
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 bg-indigo-50/30 dark:bg-neutral-900/30">
          <div className="container mx-auto px-6">
            <SectionHeading 
              badge="Core Features"
              badgeColor="bg-indigo-100 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400"
              title="Everything you need to scale"
              subtitle="Our platform provides the tools and infrastructure necessary for modern digital transformation."
            />
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <FeatureCard 
                icon={Cpu}
                title="Edge Computing"
                colorClass="bg-indigo-500"
                description="Deploy workloads closer to your users with our global edge network for sub-10ms latency."
              />
              <FeatureCard 
                icon={Shield}
                title="Zero Trust Security"
                colorClass="bg-violet-500"
                description="Advanced security protocols that verify every request, ensuring your data remains private and secure."
              />
              <FeatureCard 
                icon={Cloud}
                title="Multi-Cloud Sync"
                colorClass="bg-cyan-500"
                description="Seamlessly synchronize data across AWS, Azure, and Google Cloud with a single unified interface."
              />
              <FeatureCard 
                icon={BarChart3}
                title="Real-time Analytics"
                colorClass="bg-rose-500"
                description="Gain deep insights into your infrastructure performance with our AI-powered monitoring dashboard."
              />
              <FeatureCard 
                icon={Globe}
                title="Global Delivery"
                colorClass="bg-emerald-500"
                description="Distribute your content globally with our high-performance CDN and intelligent routing."
              />
              <FeatureCard 
                icon={Zap}
                title="Instant Scaling"
                colorClass="bg-amber-500"
                description="Auto-scale your resources in milliseconds to handle traffic spikes without any downtime."
              />
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-24 border-y border-neutral-100 dark:border-neutral-900 bg-white dark:bg-neutral-950">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
              {[
                { label: "Active Users", value: "500K+", color: "text-indigo-600" },
                { label: "Uptime SLA", value: "99.99%", color: "text-violet-600" },
                { label: "Global Nodes", value: "120+", color: "text-cyan-600" },
                { label: "Data Processed", value: "2PB/day", color: "text-rose-600" }
              ].map((stat, i) => (
                <div key={i}>
                  <div className={`text-4xl font-bold ${stat.color} mb-2`}>{stat.value}</div>
                  <div className="text-sm text-neutral-500 dark:text-neutral-400 font-medium uppercase tracking-wider">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24">
          <div className="container mx-auto px-6">
            <div className="relative rounded-[3rem] bg-gradient-to-br from-indigo-600 via-violet-600 to-pink-600 p-12 md:p-24 overflow-hidden shadow-2xl shadow-indigo-500/20">
              <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
              
              <div className="relative z-10 max-w-3xl mx-auto text-center">
                <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 tracking-tight">
                  Ready to transform your IT infrastructure?
                </h2>
                <p className="text-lg text-white/80 mb-12 leading-relaxed">
                  Join thousands of enterprises that trust Nexus for their mission-critical operations. 
                  Start your 14-day free trial today.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <button className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white text-indigo-600 font-bold text-lg hover:shadow-xl hover:-translate-y-1 transition-all">
                    Start Free Trial
                  </button>
                  <button className="w-full sm:w-auto px-8 py-4 rounded-2xl border border-white/30 text-white font-bold text-lg hover:bg-white/10 transition-all flex items-center justify-center gap-2">
                    Contact Sales <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-12 border-t border-neutral-100 dark:border-neutral-900 bg-slate-50 dark:bg-neutral-950">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-12 mb-16">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-gradient-to-br from-indigo-600 to-violet-600 rounded-lg flex items-center justify-center">
                  <Zap className="w-5 h-5 text-white" />
                </div>
                <span className="font-bold text-xl tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">NEXUS</span>
              </div>
              <p className="text-neutral-500 dark:text-neutral-400 max-w-xs mb-6">
                Building the next generation of IT infrastructure for a connected world.
              </p>
              <div className="flex items-center gap-4">
                <Twitter className="w-5 h-5 text-neutral-400 hover:text-indigo-600 cursor-pointer transition-colors" />
                <Github className="w-5 h-5 text-neutral-400 hover:text-indigo-600 cursor-pointer transition-colors" />
                <Linkedin className="w-5 h-5 text-neutral-400 hover:text-indigo-600 cursor-pointer transition-colors" />
              </div>
            </div>
            
            {[
              { title: "Product", links: ["Features", "Security", "Pricing", "API"] },
              { title: "Company", links: ["About", "Careers", "Blog", "Press"] },
              { title: "Resources", links: ["Documentation", "Help Center", "Status", "Terms"] },
              { title: "Legal", links: ["Privacy", "Cookies", "Licenses", "Settings"] }
            ].map((group) => (
              <div key={group.title}>
                <h4 className="font-bold text-neutral-900 dark:text-white mb-6">{group.title}</h4>
                <ul className="space-y-4">
                  {group.links.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-sm text-neutral-500 dark:text-neutral-400 hover:text-indigo-600 transition-colors">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          
          <div className="flex flex-col md:row items-center justify-between pt-8 border-t border-neutral-100 dark:border-neutral-900 text-sm text-neutral-500 dark:text-neutral-400">
            <p>© 2026 Nexus IT Solutions Inc. All rights reserved.</p>
            <div className="flex items-center gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-indigo-600 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-indigo-600 transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
