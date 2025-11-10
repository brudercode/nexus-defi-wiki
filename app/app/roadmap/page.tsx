
import { WikiLayout } from '@/components/wiki-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { ArrowRight, Calendar, Target, Zap, Users, Globe, Shield, CheckCircle, Clock, Star } from 'lucide-react'

export default function RoadmapPage() {
  const quarters = [
    {
      period: "Q4 2024",
      title: "Foundation & MVP",
      status: "In Progress",
      progress: 75,
      items: [
        { feature: "MPC Wallet Integration", status: "Completed", priority: "High" },
        { feature: "Multi-Chain Support (ETH, Polygon)", status: "Completed", priority: "High" },
        { feature: "Basic DeFi Interactions", status: "In Progress", priority: "High" },
        { feature: "Simple Guild System", status: "In Progress", priority: "Medium" },
        { feature: "Security Audits Phase 1", status: "Planned", priority: "High" }
      ]
    },
    {
      period: "Q1 2025",
      title: "Enhanced Features",
      status: "Planned",
      progress: 0,
      items: [
        { feature: "ERC-4337 Account Abstraction", status: "Planned", priority: "High" },
        { feature: "Arbitrum Integration", status: "Planned", priority: "Medium" },
        { feature: "Advanced Yield Strategies", status: "Planned", priority: "High" },
        { feature: "Guild Governance MVP", status: "Planned", priority: "Medium" },
        { feature: "Mobile App Beta", status: "Planned", priority: "High" }
      ]
    },
    {
      period: "Q2 2025",
      title: "Community & Scale",
      status: "Planned",
      progress: 0,
      items: [
        { feature: "Full Guild System", status: "Planned", priority: "High" },
        { feature: "Solana Integration", status: "Planned", priority: "Medium" },
        { feature: "AI Assistant Beta", status: "Planned", priority: "Medium" },
        { feature: "Cross-Chain Bridge Integration", status: "Planned", priority: "High" },
        { feature: "Advanced Analytics Dashboard", status: "Planned", priority: "Medium" }
      ]
    },
    {
      period: "Q3 2025",
      title: "AI & Innovation",
      status: "Planned",
      progress: 0,
      items: [
        { feature: "Natural Language DeFi Commands", status: "Research", priority: "High" },
        { feature: "Predictive Yield Optimization", status: "Research", priority: "Medium" },
        { feature: "Ceremonial Framework Implementation", status: "Planned", priority: "Low" },
        { feature: "Enterprise Partnership Program", status: "Planned", priority: "Medium" },
        { feature: "Bug Bounty Program Launch", status: "Planned", priority: "High" }
      ]
    },
    {
      period: "Q4 2025",
      title: "Ecosystem Maturity",
      status: "Vision",
      progress: 0,
      items: [
        { feature: "Full AI Assistant Launch", status: "Vision", priority: "High" },
        { feature: "Plugin Ecosystem", status: "Vision", priority: "Medium" },
        { feature: "Institutional Features", status: "Vision", priority: "High" },
        { feature: "Global Compliance Framework", status: "Vision", priority: "High" },
        { feature: "Academic Research Partnerships", status: "Vision", priority: "Low" }
      ]
    }
  ]

  const milestones = [
    {
      title: "Genesis Launch",
      date: "Q4 2024",
      description: "Initial platform launch with core wallet and DeFi features",
      achievements: ["MPC wallet deployment", "Multi-chain support", "Basic DeFi integrations"],
      status: "In Progress"
    },
    {
      title: "Community Growth",
      date: "Q1 2025",
      description: "Guild system activation and community onboarding",
      achievements: ["1000 active users", "50 active guilds", "Mobile app launch"],
      status: "Planned"
    },
    {
      title: "Innovation Wave",
      date: "Q2 2025",
      description: "AI integration and cross-chain capabilities",
      achievements: ["AI assistant beta", "Cross-chain swaps", "Advanced yield strategies"],
      status: "Planned"
    },
    {
      title: "Ecosystem Leader",
      date: "Q4 2025",
      description: "Market-leading DeFi infrastructure platform",
      achievements: ["100k users", "Enterprise partnerships", "Academic recognition"],
      status: "Vision"
    }
  ]

  const focusAreas = [
    {
      area: "Security & Trust",
      icon: <Shield className="h-6 w-6" />,
      description: "Building the most secure DeFi infrastructure",
      initiatives: [
        "Multi-party computation advancement",
        "Formal verification of smart contracts",
        "Continuous security auditing",
        "Bug bounty program expansion"
      ]
    },
    {
      area: "User Experience",
      icon: <Zap className="h-6 w-6" />,
      description: "Simplifying DeFi for mainstream adoption",
      initiatives: [
        "Seedless wallet onboarding",
        "One-click DeFi strategies",
        "Natural language interfaces",
        "Mobile-first design"
      ]
    },
    {
      area: "Community Governance",
      icon: <Users className="h-6 w-6" />,
      description: "Empowering decentralized community management",
      initiatives: [
        "Guild system enhancement",
        "Ceremonial framework development",
        "Reputation-based governance",
        "Cross-guild collaboration tools"
      ]
    },
    {
      area: "Multi-Chain Future",
      icon: <Globe className="h-6 w-6" />,
      description: "Universal DeFi access across all blockchains",
      initiatives: [
        "New chain integrations",
        "Cross-chain yield optimization",
        "Universal liquidity access",
        "Chain-agnostic user experience"
      ]
    }
  ]

  return (
    <WikiLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <ArrowRight className="h-8 w-8 text-primary" />
            <div>
              <h1 className="text-4xl font-bold">Development Roadmap</h1>
              <p className="text-lg text-muted-foreground">
                Our journey toward the future of decentralized finance
              </p>
            </div>
          </div>
        </div>

        {/* Vision Statement */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Star className="h-5 w-5" />
              Our Vision
            </CardTitle>
            <CardDescription>
              Building the most accessible, secure, and community-driven DeFi platform
            </CardDescription>
          </CardHeader>
          <CardContent className="prose prose-slate max-w-none dark:prose-invert">
            <p>
              Nexus DeFi Vault aims to become the foundational infrastructure for decentralized finance,
              combining cutting-edge security with intuitive user experience. Our roadmap reflects our
              commitment to <strong>community-first development</strong>, <strong>security excellence</strong>,
              and <strong>innovative features</strong> that push the boundaries of what's possible in DeFi.
            </p>
            <div className="not-prose mt-6">
              <Alert>
                <Target className="h-4 w-4" />
                <AlertDescription>
                  <strong>Community-Driven Development:</strong> Our roadmap is continuously refined based on
                  community feedback, market needs, and technological advances. Join our governance discussions
                  to help shape the future of Nexus DeFi Vault.
                </AlertDescription>
              </Alert>
            </div>
          </CardContent>
        </Card>

        {/* Quarterly Roadmap */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold">Quarterly Development Timeline</h2>
          <div className="space-y-8">
            {quarters.map((quarter, index) => (
              <Card key={index} className={`border-l-4 ${
                quarter.status === 'In Progress' ? 'border-l-primary' :
                quarter.status === 'Planned' ? 'border-l-blue-500' :
                'border-l-purple-500'
              }`}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Calendar className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <CardTitle className="text-xl">{quarter.period}</CardTitle>
                        <CardDescription>{quarter.title}</CardDescription>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge variant={
                        quarter.status === 'In Progress' ? 'default' :
                        quarter.status === 'Planned' ? 'secondary' :
                        'outline'
                      }>
                        {quarter.status}
                      </Badge>
                      <div className="text-sm text-muted-foreground mt-1">
                        {quarter.progress}% Complete
                      </div>
                    </div>
                  </div>
                  {quarter.progress > 0 && (
                    <div className="w-full bg-muted rounded-full h-2 mt-3">
                      <div
                        className="bg-primary rounded-full h-2 transition-all duration-500"
                        style={{ width: `${quarter.progress}%` }}
                      />
                    </div>
                  )}
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {quarter.items.map((item, itemIndex) => (
                      <div key={itemIndex} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-3">
                          {item.status === 'Completed' ? (
                            <CheckCircle className="h-4 w-4 text-green-500" />
                          ) : item.status === 'In Progress' ? (
                            <Clock className="h-4 w-4 text-blue-500" />
                          ) : (
                            <div className="w-4 h-4 border-2 border-muted-foreground rounded-full" />
                          )}
                          <span className="font-medium">{item.feature}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant={
                            item.priority === 'High' ? 'destructive' :
                            item.priority === 'Medium' ? 'secondary' :
                            'outline'
                          }>
                            {item.priority}
                          </Badge>
                          <Badge variant={
                            item.status === 'Completed' ? 'default' :
                            item.status === 'In Progress' ? 'secondary' :
                            'outline'
                          }>
                            {item.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Major Milestones */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5" />
              Major Milestones
            </CardTitle>
            <CardDescription>
              Key achievements and goals along our development journey
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {milestones.map((milestone, index) => (
                <div key={index} className="relative">
                  {index < milestones.length - 1 && (
                    <div className="absolute left-4 top-8 w-0.5 h-16 bg-border" />
                  )}
                  <div className="flex items-start gap-4">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      milestone.status === 'In Progress' ? 'bg-primary text-primary-foreground' :
                      milestone.status === 'Planned' ? 'bg-blue-500 text-white' :
                      'bg-purple-500 text-white'
                    }`}>
                      {index + 1}
                    </div>
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center justify-between">
                        <h3 className="text-lg font-semibold">{milestone.title}</h3>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline">{milestone.date}</Badge>
                          <Badge variant={
                            milestone.status === 'In Progress' ? 'default' :
                            milestone.status === 'Planned' ? 'secondary' :
                            'outline'
                          }>
                            {milestone.status}
                          </Badge>
                        </div>
                      </div>
                      <p className="text-muted-foreground">{milestone.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {milestone.achievements.map((achievement, achievementIndex) => (
                          <Badge key={achievementIndex} variant="outline" className="text-xs">
                            {achievement}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Strategic Focus Areas */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold">Strategic Focus Areas</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {focusAreas.map((focus, index) => (
              <Card key={index} className="h-full">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 text-primary rounded-lg">
                      {focus.icon}
                    </div>
                    <div>
                      <CardTitle className="text-lg">{focus.area}</CardTitle>
                      <CardDescription>{focus.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <h4 className="font-semibold text-sm">Key Initiatives:</h4>
                    <ul className="space-y-2">
                      {focus.initiatives.map((initiative, initiativeIndex) => (
                        <li key={initiativeIndex} className="flex items-center gap-2 text-sm">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                          <span>{initiative}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Community Input */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Community-Driven Development
            </CardTitle>
            <CardDescription>
              How the community shapes our roadmap and priorities
            </CardDescription>
          </CardHeader>
          <CardContent className="prose prose-slate max-w-none dark:prose-invert">
            <p>
              Our roadmap is a living document that evolves based on community needs, market conditions,
              and technological advances. We believe in transparent, collaborative development where
              every voice matters.
            </p>

            <h3>Ways to Influence Our Roadmap</h3>
            <div className="not-prose grid md:grid-cols-2 gap-4 mt-4">
              <div className="border rounded-lg p-4">
                <h4 className="font-semibold mb-2">Guild Proposals</h4>
                <p className="text-sm text-muted-foreground">
                  Submit feature requests and vote on development priorities through the guild system.
                </p>
              </div>
              <div className="border rounded-lg p-4">
                <h4 className="font-semibold mb-2">GitHub Issues</h4>
                <p className="text-sm text-muted-foreground">
                  Report bugs, suggest improvements, and contribute to technical discussions.
                </p>
              </div>
              <div className="border rounded-lg p-4">
                <h4 className="font-semibold mb-2">Community Calls</h4>
                <p className="text-sm text-muted-foreground">
                  Join monthly roadmap reviews and provide direct feedback to the core team.
                </p>
              </div>
              <div className="border rounded-lg p-4">
                <h4 className="font-semibold mb-2">Developer Feedback</h4>
                <p className="text-sm text-muted-foreground">
                  API usage patterns and integration challenges directly inform our priorities.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Risk Factors */}
        <Card>
          <CardHeader>
            <CardTitle>Risk Factors & Contingencies</CardTitle>
            <CardDescription>
              Potential challenges and our mitigation strategies
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="border rounded-lg p-4">
                <h4 className="font-semibold text-red-600 mb-2">Regulatory Changes</h4>
                <p className="text-sm text-muted-foreground mb-2">
                  Evolving DeFi regulations could impact feature development and availability.
                </p>
                <p className="text-sm"><strong>Mitigation:</strong> Active regulatory monitoring, legal compliance framework, flexible architecture.</p>
              </div>
              <div className="border rounded-lg p-4">
                <h4 className="font-semibold text-yellow-600 mb-2">Technology Dependencies</h4>
                <p className="text-sm text-muted-foreground mb-2">
                  Changes to underlying protocols (Web3Auth, Layer 2s) could affect our timeline.
                </p>
                <p className="text-sm"><strong>Mitigation:</strong> Multiple provider relationships, open-source alternatives, modular architecture.</p>
              </div>
              <div className="border rounded-lg p-4">
                <h4 className="font-semibold text-blue-600 mb-2">Market Conditions</h4>
                <p className="text-sm text-muted-foreground mb-2">
                  Crypto market volatility could impact user adoption and funding.
                </p>
                <p className="text-sm"><strong>Mitigation:</strong> Diversified revenue streams, conservative treasury management, focus on utility.</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </WikiLayout>
  )
}
