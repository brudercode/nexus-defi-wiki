
import { WikiLayout } from '@/components/wiki-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Wallet, Shield, Zap, Users, Code, Globe, BarChart3, Cog, ChevronRight } from 'lucide-react'

export default function FeaturesPage() {
  const coreFeatures = [
    {
      icon: <Shield className="h-6 w-6" />,
      title: "MPC & Social Login",
      description: "Seedless wallet management with multi-party computation",
      status: "Alpha",
      details: [
        "Google, Apple, social account integration",
        "Multi-party computation for key sharding",
        "Social recovery through trusted contacts",
        "No seed phrases to manage or lose"
      ]
    },
    {
      icon: <Globe className="h-6 w-6" />,
      title: "Multi-Chain Support",
      description: "Seamless operation across multiple blockchain networks",
      status: "Beta",
      details: [
        "Ethereum, Polygon, Arbitrum compatibility",
        "Solana integration for broader DeFi access",
        "Unified interface across all chains",
        "Cross-chain asset bridging"
      ]
    },
    {
      icon: <Wallet className="h-6 w-6" />,
      title: "Smart Accounts (ERC-4337)",
      description: "Account abstraction for enhanced user experience",
      status: "Development",
      details: [
        "Gasless transactions for improved UX",
        "Programmable account logic",
        "Batch transaction execution",
        "Custom validation rules"
      ]
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Guild System",
      description: "Community-driven governance and shared treasuries",
      status: "Planning",
      details: [
        "Family, Neighborhood, Syndicate structures",
        "Shared wallets with approval rules",
        "Hierarchical permission systems",
        "Collaborative decision making"
      ]
    },
    {
      icon: <Zap className="h-6 w-6" />,
      title: "AI Assistant",
      description: "Natural language DeFi interactions and strategy recommendations",
      status: "Research",
      details: [
        "Natural language command processing",
        "Automated strategy recommendations",
        "Code and contract generation",
        "Multi-language support"
      ]
    },
    {
      icon: <BarChart3 className="h-6 w-6" />,
      title: "Analytics & Forecasting",
      description: "Advanced portfolio analytics and market predictions",
      status: "Development",
      details: [
        "Real-time portfolio performance tracking",
        "Market trend analysis and forecasting",
        "Automated reporting through n8n",
        "Risk assessment and optimization"
      ]
    }
  ]

  const automationFeatures = [
    {
      title: "Yield Strategies",
      description: "One-click deposit into curated DeFi strategies",
      icon: <Zap className="h-5 w-5" />
    },
    {
      title: "Scheduled Transactions",
      description: "Automate DCA, recurring payments, bill-splitting",
      icon: <Cog className="h-5 w-5" />
    },
    {
      title: "Limit Orders",
      description: "Price triggers for automated asset trading",
      icon: <BarChart3 className="h-5 w-5" />
    },
    {
      title: "Rebalancing",
      description: "Automatic portfolio rebalancing based on targets",
      icon: <Globe className="h-5 w-5" />
    }
  ]

  const communityFeatures = [
    {
      title: "Shared Treasuries",
      description: "Group wallets with programmable approval rules",
      icon: <Users className="h-5 w-5" />
    },
    {
      title: "In-App Governance",
      description: "Submit and vote on proposals, manage DAO operations",
      icon: <Shield className="h-5 w-5" />
    },
    {
      title: "Permission Management",
      description: "Fine-grained access control for treasury operations",
      icon: <Code className="h-5 w-5" />
    },
    {
      title: "Collaborative Planning",
      description: "Group strategy development and execution",
      icon: <Wallet className="h-5 w-5" />
    }
  ]

  return (
    <WikiLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Zap className="h-8 w-8 text-primary" />
            <div>
              <h1 className="text-4xl font-bold">Features & Capabilities</h1>
              <p className="text-lg text-muted-foreground">
                Comprehensive breakdown of Nexus DeFi Vault functionality
              </p>
            </div>
          </div>
        </div>

        {/* Core Features Overview */}
        <Card>
          <CardHeader>
            <CardTitle>Core Features Overview</CardTitle>
            <CardDescription>
              Primary capabilities that define the Nexus DeFi Vault experience
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-6">
              {coreFeatures.map((feature, index) => (
                <Card key={index} className="border-l-4 border-l-primary">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-primary/10 text-primary rounded-lg">
                          {feature.icon}
                        </div>
                        <div>
                          <CardTitle className="text-lg">{feature.title}</CardTitle>
                          <CardDescription>{feature.description}</CardDescription>
                        </div>
                      </div>
                      <Badge variant={
                        feature.status === 'Alpha' ? 'default' :
                        feature.status === 'Beta' ? 'secondary' :
                        feature.status === 'Development' ? 'outline' :
                        feature.status === 'Planning' ? 'secondary' :
                        'outline'
                      }>
                        {feature.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="grid md:grid-cols-2 gap-2">
                      {feature.details.map((detail, detailIndex) => (
                        <div key={detailIndex} className="flex items-center gap-2 text-sm">
                          <ChevronRight className="h-3 w-3 text-primary" />
                          <span>{detail}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Automation Features */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold">Automation & Yield Features</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {automationFeatures.map((feature, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 text-primary rounded-lg">
                      {feature.icon}
                    </div>
                    <div>
                      <CardTitle className="text-lg">{feature.title}</CardTitle>
                      <CardDescription>{feature.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>

        {/* Community Features */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold">Community & Shared Wallet Features</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {communityFeatures.map((feature, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 text-primary rounded-lg">
                      {feature.icon}
                    </div>
                    <div>
                      <CardTitle className="text-lg">{feature.title}</CardTitle>
                      <CardDescription>{feature.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>

        {/* Technical Integration Features */}
        <Card>
          <CardHeader>
            <CardTitle>Technical Integration Capabilities</CardTitle>
            <CardDescription>
              Advanced technical features for developers and power users
            </CardDescription>
          </CardHeader>
          <CardContent className="prose prose-slate max-w-none dark:prose-invert">
            <div className="not-prose space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Developer Tools</h3>
                  <ul className="space-y-2 text-sm">
                    <li>• Dockerized development environment</li>
                    <li>• Plugin interface for 3rd party integrations</li>
                    <li>• API gateway for app-to-agent interaction</li>
                    <li>• GitHub Copilot integration for AI-assisted development</li>
                    <li>• Comprehensive SDK for custom applications</li>
                  </ul>
                </div>
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Protocol Integrations</h3>
                  <ul className="space-y-2 text-sm">
                    <li>• DeFiLlama for yield discovery</li>
                    <li>• Zapper for portfolio aggregation</li>
                    <li>• Safe Core for multi-sig functionality</li>
                    <li>• LayerZero/Axelar for cross-chain operations</li>
                    <li>• Snapshot for decentralized governance</li>
                  </ul>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Security Features */}
        <Card>
          <CardHeader>
            <CardTitle>Security & Privacy Features</CardTitle>
            <CardDescription>
              Comprehensive security measures protecting user assets and data
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-primary" />
                  <h3 className="font-semibold">Authentication Security</h3>
                </div>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Multi-Party Computation (MPC)</li>
                  <li>• Social recovery mechanisms</li>
                  <li>• Hardware wallet integration</li>
                  <li>• Biometric authentication</li>
                </ul>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Code className="h-5 w-5 text-primary" />
                  <h3 className="font-semibold">Smart Contract Security</h3>
                </div>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Audited smart contracts</li>
                  <li>• Upgradeable architecture</li>
                  <li>• Time-locked operations</li>
                  <li>• Emergency pause functionality</li>
                </ul>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Globe className="h-5 w-5 text-primary" />
                  <h3 className="font-semibold">Data Privacy</h3>
                </div>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• End-to-end encryption</li>
                  <li>• IPFS decentralized storage</li>
                  <li>• Zero-knowledge proofs</li>
                  <li>• Privacy-preserving inference</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Feature Comparison Table */}
        <Card>
          <CardHeader>
            <CardTitle>Feature Status Matrix</CardTitle>
            <CardDescription>
              Current development status of all major features
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr>
                    <th className="text-left">Feature Category</th>
                    <th className="text-left">Component</th>
                    <th className="text-left">Status</th>
                    <th className="text-left">Target Release</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Authentication</td>
                    <td>MPC & Social Login</td>
                    <td><Badge>Alpha</Badge></td>
                    <td>Q4 2024</td>
                  </tr>
                  <tr>
                    <td>Multi-Chain</td>
                    <td>Ethereum, Polygon, Arbitrum</td>
                    <td><Badge variant="secondary">Beta</Badge></td>
                    <td>Q1 2025</td>
                  </tr>
                  <tr>
                    <td>Smart Accounts</td>
                    <td>ERC-4337 Implementation</td>
                    <td><Badge variant="outline">Development</Badge></td>
                    <td>Q2 2025</td>
                  </tr>
                  <tr>
                    <td>AI Integration</td>
                    <td>Natural Language Processing</td>
                    <td><Badge variant="secondary">Research</Badge></td>
                    <td>Q3 2025</td>
                  </tr>
                  <tr>
                    <td>Governance</td>
                    <td>Guild System</td>
                    <td><Badge variant="secondary">Planning</Badge></td>
                    <td>Q4 2025</td>
                  </tr>
                  <tr>
                    <td>Analytics</td>
                    <td>Portfolio Tracking</td>
                    <td><Badge variant="outline">Development</Badge></td>
                    <td>Q2 2025</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </WikiLayout>
  )
}
