'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { BarChart3, TrendingUp, Users, Shield, Zap, Lock, ArrowRight } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/20">
      {/* Navigation */}
      <nav className="border-b border-border sticky top-0 bg-background/95 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BarChart3 className="text-primary" size={32} />
            <span className="text-2xl font-bold">SaaS Dashboard</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/auth/login">
              <Button variant="outline">Login</Button>
            </Link>
            <Link href="/auth/sign-up">
              <Button>Sign Up</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h1 className="text-5xl font-bold mb-6 text-balance">
          Enterprise-Grade Analytics & Team Management
        </h1>
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-balance">
          Build, scale, and manage your SaaS with comprehensive dashboards, real-time analytics, and powerful team collaboration tools.
        </p>
        <div className="flex gap-4 justify-center">
          <Link href="/auth/sign-up">
            <Button size="lg" className="gap-2">
              Get Started <ArrowRight size={20} />
            </Button>
          </Link>
          <Link href="/auth/login">
            <Button size="lg" variant="outline">
              Login
            </Button>
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <h2 className="text-3xl font-bold text-center mb-12">Powerful Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div className="p-8 border border-border rounded-lg hover:shadow-lg transition-shadow">
            <BarChart3 className="text-primary mb-4" size={32} />
            <h3 className="text-xl font-semibold mb-2">Real-Time Analytics</h3>
            <p className="text-muted-foreground">
              Track user activity, engagement metrics, and revenue in real-time with interactive dashboards.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="p-8 border border-border rounded-lg hover:shadow-lg transition-shadow">
            <TrendingUp className="text-green-600 mb-4" size={32} />
            <h3 className="text-xl font-semibold mb-2">Revenue Tracking</h3>
            <p className="text-muted-foreground">
              Monitor MRR, subscription plans, and revenue trends with detailed financial reports and exports.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="p-8 border border-border rounded-lg hover:shadow-lg transition-shadow">
            <Users className="text-blue-600 mb-4" size={32} />
            <h3 className="text-xl font-semibold mb-2">Team Management</h3>
            <p className="text-muted-foreground">
              Invite team members, manage roles and permissions, and collaborate seamlessly across your organization.
            </p>
          </div>

          {/* Feature 4 */}
          <div className="p-8 border border-border rounded-lg hover:shadow-lg transition-shadow">
            <Lock className="text-purple-600 mb-4" size={32} />
            <h3 className="text-xl font-semibold mb-2">Secure Access Control</h3>
            <p className="text-muted-foreground">
              Row-level security, role-based access, and comprehensive audit logs to keep your data safe.
            </p>
          </div>

          {/* Feature 5 */}
          <div className="p-8 border border-border rounded-lg hover:shadow-lg transition-shadow">
            <Zap className="text-orange-600 mb-4" size={32} />
            <h3 className="text-xl font-semibold mb-2">Export & Reports</h3>
            <p className="text-muted-foreground">
              Generate detailed reports and export data to CSV for further analysis and sharing.
            </p>
          </div>

          {/* Feature 6 */}
          <div className="p-8 border border-border rounded-lg hover:shadow-lg transition-shadow">
            <Shield className="text-red-600 mb-4" size={32} />
            <h3 className="text-xl font-semibold mb-2">Admin Panel</h3>
            <p className="text-muted-foreground">
              Dedicated admin interface for system monitoring, user management, and configuration.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 py-20 text-center bg-primary/5 rounded-lg">
        <h2 className="text-3xl font-bold mb-4">Ready to Scale Your SaaS?</h2>
        <p className="text-lg text-muted-foreground mb-8">
          Start with a free account and get instant access to all features.
        </p>
        <Link href="/auth/sign-up">
          <Button size="lg" className="gap-2">
            Create Your Account <ArrowRight size={20} />
          </Button>
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 mt-20">
        <div className="max-w-7xl mx-auto px-4 text-center text-muted-foreground">
          <p>&copy; 2024 SaaS Dashboard. Built with Next.js & Supabase.</p>
        </div>
      </footer>
    </div>
  )
}
