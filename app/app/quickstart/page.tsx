
import { WikiLayout } from '@/components/wiki-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Play, Wallet, Zap, Users, CheckCircle, ArrowRight, Info, ExternalLink } from 'lucide-react'
import Link from 'next/link'

export default function QuickStartPage() {
  const quickSteps = [
    {
      step: "Create Account",
      description: "Sign up using your Google, Apple, or other social accounts",
      time: "< 1 minute",
      icon: <Wallet className="h-5 w-5" />
    },
    {
      step: "Verify Identity",
      description: "Complete the simple identity verification process",
      time: "2-3 minutes",
      icon: <CheckCircle className="h-5 w-5" />
    },
    {
      step: "Fund Wallet",
      description: "Transfer crypto or buy directly within the app",
      time: "5-10 minutes",
      icon: <ArrowRight className="h-5 w-5" />
    },
    {
      step: "Start Earning",
      description: "Choose a yield strategy and start earning rewards",
      time: "1-2 minutes",
      icon: <Zap className="h-5 w-5" />
    }
  ]

  const firstActions = [
    {
      action: "Connect Your First Wallet",
      description: "Link an existing wallet or create a new seedless wallet",
      benefit: "Instant access to your crypto assets",
      difficulty: "Beginner"
    },
    {
      action: "Join a Guild",
      description: "Connect with like-minded DeFi enthusiasts",
      benefit: "Learn from the community and share strategies",
      difficulty: "Beginner"
    },
    {
      action: "Try Dollar-Cost Averaging",
      description: "Set up automated recurring purchases",
      benefit: "Build your portfolio systematically",
      difficulty: "Beginner"
    },
    {
      action: "Explore Yield Strategies",
      description: "Discover curated DeFi yield opportunities",
      benefit: "Earn passive income on your crypto",
      difficulty: "Intermediate"
    }
  ]

  const commonScenarios = [
    {
      scenario: "New to DeFi",
      description: "First time exploring decentralized finance",
      recommendation: "Start with our guided tutorial and join the 'DeFi Beginners' guild for support",
      nextSteps: ["Complete the tutorial", "Join beginner guild", "Start with stablecoin strategies"]
    },
    {
      scenario: "Experienced DeFi User",
      description: "Already familiar with DeFi protocols",
      recommendation: "Import your existing wallets and explore our advanced yield strategies",
      nextSteps: ["Connect existing wallets", "Try cross-chain features", "Create or join advanced guilds"]
    },
    {
      scenario: "Group Treasury Management",
      description: "Managing funds for a team or organization",
      recommendation: "Create a guild and set up shared treasury with multi-signature approvals",
      nextSteps: ["Create guild", "Invite team members", "Configure approval rules"]
    }
  ]

  return (
    <WikiLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Play className="h-8 w-8 text-primary" />
            <div>
              <h1 className="text-4xl font-bold">Quick Start Guide</h1>
              <p className="text-lg text-muted-foreground">
                Get up and running with Nexus DeFi Vault in minutes
              </p>
            </div>
          </div>
        </div>

        {/* Quick Launch */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="h-5 w-5" />
              Launch Nexus DeFi Vault
            </CardTitle>
            <CardDescription>
              Start your DeFi journey in under 10 minutes
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center space-y-4">
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
                  <Link href="https://app.nexusvault.org">
                    <Play className="h-4 w-4 mr-2" />
                    Launch App
                    <ExternalLink className="h-4 w-4 ml-2" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="https://testnet.nexusvault.org">
                    Try Testnet
                    <ExternalLink className="h-4 w-4 ml-2" />
                  </Link>
                </Button>
              </div>
              <p className="text-sm text-muted-foreground">
                No installation required • Available on web and mobile
              </p>
            </div>

            <Alert>
              <Info className="h-4 w-4" />
              <AlertDescription>
                <strong>New Users:</strong> We recommend starting with our testnet to explore features
                risk-free before using real funds on the mainnet.
              </AlertDescription>
            </Alert>
          </CardContent>
        </Card>

        {/* 4-Step Process */}
        <Card>
          <CardHeader>
            <CardTitle>Get Started in 4 Simple Steps</CardTitle>
            <CardDescription>
              Your journey from sign-up to earning DeFi yields
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {quickSteps.map((step, index) => (
                <div key={index} className="text-center space-y-4">
                  <div className="relative">
                    <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto">
                      {step.icon}
                    </div>
                    <div className="absolute -top-1 -right-1 w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-bold">
                      {index + 1}
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold">{step.step}</h3>
                    <p className="text-sm text-muted-foreground">{step.description}</p>
                    <Badge variant="outline" className="mt-2">
                      {step.time}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* First Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Recommended First Actions</CardTitle>
            <CardDescription>
              Essential activities to get the most out of the platform
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              {firstActions.map((action, index) => (
                <div key={index} className="border rounded-lg p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold">{action.action}</h3>
                    <Badge variant={
                      action.difficulty === 'Beginner' ? 'secondary' :
                      action.difficulty === 'Intermediate' ? 'outline' :
                      'default'
                    }>
                      {action.difficulty}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{action.description}</p>
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-green-600 font-medium">{action.benefit}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* User Scenarios */}
        <Card>
          <CardHeader>
            <CardTitle>Choose Your Path</CardTitle>
            <CardDescription>
              Personalized recommendations based on your experience level
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {commonScenarios.map((scenario, index) => (
                <div key={index} className="border rounded-lg p-6 space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold">{scenario.scenario}</h3>
                    <p className="text-sm text-muted-foreground">{scenario.description}</p>
                  </div>
                  <div className="bg-muted/50 rounded-lg p-4">
                    <h4 className="font-medium mb-2">💡 Our Recommendation</h4>
                    <p className="text-sm">{scenario.recommendation}</p>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Next Steps:</h4>
                    <ul className="space-y-1">
                      {scenario.nextSteps.map((step, stepIndex) => (
                        <li key={stepIndex} className="flex items-center gap-2 text-sm">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Essential Features */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Wallet className="h-5 w-5" />
                Wallet Management
              </CardTitle>
              <CardDescription>
                Master the basics of managing your crypto assets
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                  <div>
                    <div className="font-medium text-sm">Seedless Security</div>
                    <div className="text-xs text-muted-foreground">
                      No need to manage seed phrases - use social login with MPC protection
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                  <div>
                    <div className="font-medium text-sm">Multi-Chain Access</div>
                    <div className="text-xs text-muted-foreground">
                      Single interface for Ethereum, Polygon, Arbitrum, and more
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                  <div>
                    <div className="font-medium text-sm">Portfolio Overview</div>
                    <div className="text-xs text-muted-foreground">
                      Real-time tracking of all your assets and their performance
                    </div>
                  </div>
                </div>
              </div>
              <Button asChild variant="outline" className="w-full">
                <Link href="/features#wallet">
                  Learn About Wallet Features
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Guild Participation
              </CardTitle>
              <CardDescription>
                Join communities and participate in collective governance
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                  <div>
                    <div className="font-medium text-sm">Find Your Community</div>
                    <div className="text-xs text-muted-foreground">
                      Join guilds based on interests, experience, or investment goals
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                  <div>
                    <div className="font-medium text-sm">Shared Treasuries</div>
                    <div className="text-xs text-muted-foreground">
                      Pool resources with others for larger investment opportunities
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                  <div>
                    <div className="font-medium text-sm">Collective Decision Making</div>
                    <div className="text-xs text-muted-foreground">
                      Vote on proposals and help shape guild strategies
                    </div>
                  </div>
                </div>
              </div>
              <Button asChild variant="outline" className="w-full">
                <Link href="/governance">
                  Learn About Governance
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Safety Tips */}
        <Card>
          <CardHeader>
            <CardTitle>Safety & Security Tips</CardTitle>
            <CardDescription>
              Essential practices to keep your assets secure
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-green-600">✅ Best Practices</h3>
                <ul className="space-y-2 text-sm">
                  <li>• Use strong, unique passwords for your social accounts</li>
                  <li>• Enable two-factor authentication on all linked accounts</li>
                  <li>• Start with small amounts while learning the platform</li>
                  <li>• Regularly review your portfolio and transaction history</li>
                  <li>• Keep your recovery contacts up to date</li>
                  <li>• Only use official Nexus DeFi Vault websites and apps</li>
                </ul>
              </div>
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-red-600">❌ Avoid These Mistakes</h3>
                <ul className="space-y-2 text-sm">
                  <li>• Don't share your recovery information with anyone</li>
                  <li>• Never approve transactions you don't understand</li>
                  <li>• Don't invest more than you can afford to lose</li>
                  <li>• Avoid clicking suspicious links or downloading unknown apps</li>
                  <li>• Don't ignore security warnings or alerts</li>
                  <li>• Never provide your credentials to third-party services</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Next Steps */}
        <Card>
          <CardHeader>
            <CardTitle>Ready to Go Further?</CardTitle>
            <CardDescription>
              Continue your journey with advanced features and community engagement
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              <Link href="/features" className="block p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                <h3 className="font-semibold flex items-center gap-2">
                  <Zap className="h-4 w-4" />
                  Explore Features
                </h3>
                <p className="text-sm text-muted-foreground">Discover all platform capabilities</p>
              </Link>
              <Link href="/api" className="block p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                <h3 className="font-semibold flex items-center gap-2">
                  <ArrowRight className="h-4 w-4" />
                  API Integration
                </h3>
                <p className="text-sm text-muted-foreground">Build on top of our platform</p>
              </Link>
              <Link href="/contributing" className="block p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                <h3 className="font-semibold flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  Join Community
                </h3>
                <p className="text-sm text-muted-foreground">Contribute to the ecosystem</p>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Support */}
        <Alert>
          <Info className="h-4 w-4" />
          <AlertDescription>
            <strong>Need Help?</strong> Join our Discord community, check the documentation,
            or contact our support team. We're here to help you succeed in DeFi!
            <div className="mt-2 flex gap-2">
              <Button asChild variant="outline" size="sm">
                <Link href="https://discord.gg/nexus-defi-vault">
                  Discord
                  <ExternalLink className="h-3 w-3 ml-1" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="sm">
                <Link href="/contributing#support">
                  Support Guide
                </Link>
              </Button>
            </div>
          </AlertDescription>
        </Alert>
      </div>
    </WikiLayout>
  )
}
