
import { WikiLayout } from '@/components/wiki-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Wallet, Shield, Zap, Users, Code, Globe, ArrowRight, Github, BookOpen } from 'lucide-react'
import Link from 'next/link'

export default function HomePage() {
  const features = [
    {
      icon: <Shield className="h-6 w-6" />,
      title: "MPC Security",
      description: "Multi-party computation for seedless wallet recovery",
      status: "Alpha"
    },
    {
      icon: <Globe className="h-6 w-6" />,
      title: "Multi-Chain Support",
      description: "Ethereum, Polygon, Arbitrum, Solana compatibility",
      status: "Beta"
    },
    {
      icon: <Wallet className="h-6 w-6" />,
      title: "Smart Accounts",
      description: "ERC-4337 account abstraction for gasless transactions",
      status: "Development"
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Guild System",
      description: "Community-driven governance with shared treasuries",
      status: "Planning"
    },
    {
      icon: <Zap className="h-6 w-6" />,
      title: "AI Assistant",
      description: "Natural language prompts for DeFi interactions",
      status: "Research"
    },
    {
      icon: <Code className="h-6 w-6" />,
      title: "Developer Tools",
      description: "Docker environment with comprehensive plugin interface",
      status: "Active"
    }
  ]

  const stats = [
    { label: "Core Modules", value: "8", description: "Modular architecture components" },
    { label: "Supported Chains", value: "4+", description: "Multi-chain compatibility" },
    { label: "Security Layers", value: "3", description: "MPC, Social Recovery, AA" },
    { label: "Open Source", value: "100%", description: "Community-driven development" }
  ]

  return (
    <WikiLayout>
      <div className="space-y-8">
        {/* Hero Section */}
        <div className="text-center space-y-4 py-8">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
            <Zap className="h-4 w-4" />
            Next-Generation DeFi Infrastructure
          </div>
          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-primary via-purple-500 to-primary bg-clip-text text-transparent">
            Nexus DeFi Vault
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            A comprehensive, modular DeFi platform combining seedless security, multi-chain support,
            and community-driven governance. Built for the future of decentralized finance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
              <Link href="/installation">
                <BookOpen className="h-4 w-4 mr-2" />
                Get Started
                <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="https://github.com/nexus-defi-vault" target="_blank" rel="noopener noreferrer">
                <Github className="h-4 w-4 mr-2" />
                View on GitHub
              </Link>
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center">
              <CardContent className="p-6">
                <div className="text-2xl font-bold text-primary">{stat.value}</div>
                <div className="font-semibold">{stat.label}</div>
                <div className="text-sm text-muted-foreground">{stat.description}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Overview Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Wallet className="h-5 w-5" />
              Project Overview
            </CardTitle>
            <CardDescription>
              Understanding the vision and mission behind Nexus DeFi Vault
            </CardDescription>
          </CardHeader>
          <CardContent className="prose prose-slate max-w-none dark:prose-invert">
            <p>
              The Nexus DeFi Vault represents a paradigm shift in decentralized finance infrastructure,
              combining cutting-edge security with intuitive user experience. Our platform eliminates
              the complexity of seed phrases through Multi-Party Computation (MPC) technology while
              providing comprehensive multi-chain support and community-driven governance.
            </p>
            <div className="grid md:grid-cols-2 gap-6 mt-6 not-prose">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Core Principles</h3>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <Shield className="h-4 w-4 text-primary" />
                    <span>Security-first architecture</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-primary" />
                    <span>Community-driven development</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Code className="h-4 w-4 text-primary" />
                    <span>Modular and extensible</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Globe className="h-4 w-4 text-primary" />
                    <span>Multi-chain compatibility</span>
                  </li>
                </ul>
              </div>
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Key Benefits</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Seedless wallet management with social recovery</li>
                  <li>• Gasless transactions through account abstraction</li>
                  <li>• Automated yield strategies and DCA scheduling</li>
                  <li>• Shared treasuries with programmable governance</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Features Grid */}
        <div className="space-y-6">
          <div className="text-center">
            <h2 className="text-3xl font-bold">Platform Features</h2>
            <p className="text-muted-foreground mt-2">
              Comprehensive DeFi infrastructure with modular architecture
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-primary/10 text-primary rounded-lg">
                        {feature.icon}
                      </div>
                      <CardTitle className="text-lg">{feature.title}</CardTitle>
                    </div>
                    <Badge variant={
                      feature.status === 'Alpha' ? 'default' :
                      feature.status === 'Beta' ? 'secondary' :
                      feature.status === 'Development' ? 'outline' :
                      feature.status === 'Active' ? 'default' :
                      'secondary'
                    }>
                      {feature.status}
                    </Badge>
                  </div>
                  <CardDescription>{feature.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>

        {/* Quick Navigation */}
        <Card>
          <CardHeader>
            <CardTitle>Documentation Navigation</CardTitle>
            <CardDescription>
              Explore different sections of the documentation
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              <Link href="/architecture" className="block p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                <h3 className="font-semibold flex items-center gap-2">
                  <Code className="h-4 w-4" />
                  Architecture
                </h3>
                <p className="text-sm text-muted-foreground">Technical architecture and design patterns</p>
              </Link>
              <Link href="/features" className="block p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                <h3 className="font-semibold flex items-center gap-2">
                  <Zap className="h-4 w-4" />
                  Features
                </h3>
                <p className="text-sm text-muted-foreground">Detailed feature breakdown and capabilities</p>
              </Link>
              <Link href="/security" className="block p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                <h3 className="font-semibold flex items-center gap-2">
                  <Shield className="h-4 w-4" />
                  Security
                </h3>
                <p className="text-sm text-muted-foreground">Security specifications and MPC details</p>
              </Link>
              <Link href="/governance" className="block p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                <h3 className="font-semibold flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  Governance
                </h3>
                <p className="text-sm text-muted-foreground">Guild system and community framework</p>
              </Link>
              <Link href="/api" className="block p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                <h3 className="font-semibold flex items-center gap-2">
                  <BookOpen className="h-4 w-4" />
                  API Reference
                </h3>
                <p className="text-sm text-muted-foreground">Integration guides and API documentation</p>
              </Link>
              <Link href="/roadmap" className="block p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                <h3 className="font-semibold flex items-center gap-2">
                  <ArrowRight className="h-4 w-4" />
                  Roadmap
                </h3>
                <p className="text-sm text-muted-foreground">Development roadmap and milestones</p>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </WikiLayout>
  )
}
