
import { WikiLayout } from '@/components/wiki-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Users, Code, GitBranch, MessageSquare, Award, Shield, Heart, Info, ExternalLink } from 'lucide-react'

export default function ContributingPage() {
  const contributionTypes = [
    {
      type: "Code Development",
      icon: <Code className="h-6 w-6" />,
      description: "Frontend, backend, smart contracts, and infrastructure",
      skills: ["TypeScript/JavaScript", "Solidity", "React Native", "Node.js"],
      difficulty: "Intermediate to Advanced",
      timeCommitment: "5-20 hours/week"
    },
    {
      type: "Documentation",
      icon: <MessageSquare className="h-6 w-6" />,
      description: "Technical docs, tutorials, API references, and guides",
      skills: ["Technical writing", "Markdown", "DeFi knowledge"],
      difficulty: "Beginner to Intermediate",
      timeCommitment: "2-10 hours/week"
    },
    {
      type: "Community Support",
      icon: <Users className="h-6 w-6" />,
      description: "Help users, moderate discussions, organize events",
      skills: ["Communication", "DeFi expertise", "Community management"],
      difficulty: "Beginner to Intermediate",
      timeCommitment: "3-15 hours/week"
    },
    {
      type: "Security Research",
      icon: <Shield className="h-6 w-6" />,
      description: "Audit code, find vulnerabilities, improve security",
      skills: ["Security auditing", "Smart contract analysis", "Cryptography"],
      difficulty: "Advanced",
      timeCommitment: "10-30 hours/week"
    },
    {
      type: "Design & UX",
      icon: <Heart className="h-6 w-6" />,
      description: "UI/UX design, user research, prototyping",
      skills: ["UI/UX design", "User research", "Prototyping tools"],
      difficulty: "Intermediate",
      timeCommitment: "5-20 hours/week"
    },
    {
      type: "Translation",
      icon: <MessageSquare className="h-6 w-6" />,
      description: "Localize the platform for global accessibility",
      skills: ["Native language fluency", "Technical translation"],
      difficulty: "Beginner to Intermediate",
      timeCommitment: "2-8 hours/week"
    }
  ]

  const developmentProcess = [
    {
      step: "1. Choose an Issue",
      description: "Browse open issues on GitHub, choose one that matches your skills and interests",
      details: [
        "Look for 'good first issue' labels for beginners",
        "Check if the issue is already assigned",
        "Read the issue description and acceptance criteria carefully"
      ]
    },
    {
      step: "2. Fork & Clone",
      description: "Create your own fork of the repository and clone it locally",
      details: [
        "Fork the repository to your GitHub account",
        "Clone your fork locally using Git",
        "Set up the development environment following our guide"
      ]
    },
    {
      step: "3. Create Feature Branch",
      description: "Create a new branch for your contribution",
      details: [
        "Use descriptive branch names (e.g., fix/wallet-connection-bug)",
        "Keep branches focused on single issues",
        "Pull latest changes from main before starting"
      ]
    },
    {
      step: "4. Develop & Test",
      description: "Implement your changes with proper testing",
      details: [
        "Follow our coding standards and style guide",
        "Write or update tests for your changes",
        "Run the full test suite before submitting"
      ]
    },
    {
      step: "5. Submit Pull Request",
      description: "Create a pull request with detailed description",
      details: [
        "Use our PR template for consistent formatting",
        "Link to the related issue(s)",
        "Request review from appropriate team members"
      ]
    }
  ]

  const codeStandards = [
    {
      category: "Code Quality",
      rules: [
        "Use TypeScript for all new code",
        "Follow ESLint and Prettier configurations",
        "Write self-documenting code with clear variable names",
        "Add JSDoc comments for public functions"
      ]
    },
    {
      category: "Testing",
      rules: [
        "Maintain test coverage above 90%",
        "Write unit tests for all business logic",
        "Include integration tests for API endpoints",
        "Test edge cases and error conditions"
      ]
    },
    {
      category: "Git Practices",
      rules: [
        "Use conventional commit messages",
        "Keep commits atomic and focused",
        "Rebase instead of merge for cleaner history",
        "Sign commits with GPG when possible"
      ]
    },
    {
      category: "Security",
      rules: [
        "Never commit secrets or API keys",
        "Validate all user inputs",
        "Follow OWASP security guidelines",
        "Use security-focused linting rules"
      ]
    }
  ]

  return (
    <WikiLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Users className="h-8 w-8 text-primary" />
            <div>
              <h1 className="text-4xl font-bold">Contributing Guidelines</h1>
              <p className="text-lg text-muted-foreground">
                Join our community and help build the future of DeFi
              </p>
            </div>
          </div>
        </div>

        {/* Welcome Message */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Heart className="h-5 w-5" />
              Welcome Contributors!
            </CardTitle>
            <CardDescription>
              Your contributions make Nexus DeFi Vault better for everyone
            </CardDescription>
          </CardHeader>
          <CardContent className="prose prose-slate max-w-none dark:prose-invert">
            <p>
              We believe that the best DeFi infrastructure is built by the community, for the community.
              Whether you're a seasoned developer, a DeFi enthusiast, a design expert, or someone who
              just wants to help others learn, there's a place for you in our community.
            </p>
            <div className="not-prose mt-6">
              <Alert>
                <Info className="h-4 w-4" />
                <AlertDescription>
                  <strong>New to Open Source?</strong> Don't worry! We welcome contributors of all experience
                  levels and provide mentorship to help you get started. Check out our "good first issue"
                  labels on GitHub for beginner-friendly tasks.
                </AlertDescription>
              </Alert>
            </div>
          </CardContent>
        </Card>

        {/* Contribution Types */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold">Ways to Contribute</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {contributionTypes.map((contribution, index) => (
              <Card key={index} className="h-full">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-primary/10 text-primary rounded-lg">
                      {contribution.icon}
                    </div>
                    <CardTitle className="text-lg">{contribution.type}</CardTitle>
                  </div>
                  <CardDescription>{contribution.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-sm mb-2">Required Skills:</h4>
                      <div className="flex flex-wrap gap-1">
                        {contribution.skills.map((skill, skillIndex) => (
                          <Badge key={skillIndex} variant="outline" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="font-medium">Difficulty:</span>
                        <div className="text-muted-foreground">{contribution.difficulty}</div>
                      </div>
                      <div>
                        <span className="font-medium">Time:</span>
                        <div className="text-muted-foreground">{contribution.timeCommitment}</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Getting Started */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <GitBranch className="h-5 w-5" />
              Getting Started
            </CardTitle>
            <CardDescription>
              Step-by-step guide to your first contribution
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Prerequisites</h3>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full" />
                    <span>GitHub account</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full" />
                    <span>Git installed locally</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full" />
                    <span>Development environment setup</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full" />
                    <span>Basic understanding of our tech stack</span>
                  </li>
                </ul>
              </div>
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Community Resources</h3>
                <div className="space-y-2">
                  <a href="https://discord.gg/nexus-defi-vault" className="flex items-center gap-2 text-sm text-primary hover:underline">
                    <ExternalLink className="h-3 w-3" />
                    <span>Discord Community</span>
                  </a>
                  <a href="https://github.com/nexus-defi-vault" className="flex items-center gap-2 text-sm text-primary hover:underline">
                    <ExternalLink className="h-3 w-3" />
                    <span>GitHub Repository</span>
                  </a>
                  <a href="https://forum.nexusvault.org" className="flex items-center gap-2 text-sm text-primary hover:underline">
                    <ExternalLink className="h-3 w-3" />
                    <span>Community Forum</span>
                  </a>
                  <a href="/installation" className="flex items-center gap-2 text-sm text-primary hover:underline">
                    <ExternalLink className="h-3 w-3" />
                    <span>Development Setup Guide</span>
                  </a>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Development Process */}
        <Card>
          <CardHeader>
            <CardTitle>Development Process</CardTitle>
            <CardDescription>
              Our workflow for code contributions
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {developmentProcess.map((process, index) => (
                <div key={index} className="relative">
                  {index < developmentProcess.length - 1 && (
                    <div className="absolute left-4 top-8 w-0.5 h-16 bg-border" />
                  )}
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">
                      {index + 1}
                    </div>
                    <div className="flex-1 space-y-2">
                      <h3 className="text-lg font-semibold">{process.step}</h3>
                      <p className="text-muted-foreground">{process.description}</p>
                      <ul className="text-sm space-y-1">
                        {process.details.map((detail, detailIndex) => (
                          <li key={detailIndex} className="flex items-start gap-2">
                            <div className="w-1.5 h-1.5 bg-muted-foreground rounded-full mt-2" />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Code Standards */}
        <Card>
          <CardHeader>
            <CardTitle>Code Standards & Best Practices</CardTitle>
            <CardDescription>
              Guidelines to ensure code quality and consistency
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              {codeStandards.map((standard, index) => (
                <div key={index} className="space-y-3">
                  <h3 className="text-lg font-semibold">{standard.category}</h3>
                  <ul className="space-y-2">
                    {standard.rules.map((rule, ruleIndex) => (
                      <li key={ruleIndex} className="flex items-start gap-2 text-sm">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2" />
                        <span>{rule}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recognition */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="h-5 w-5" />
              Contributor Recognition
            </CardTitle>
            <CardDescription>
              How we acknowledge and reward community contributions
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="space-y-3">
                <h3 className="font-semibold">Recognition Levels</h3>
                <div className="space-y-2">
                  <div className="border rounded-lg p-3">
                    <div className="font-medium text-sm">Contributor</div>
                    <div className="text-xs text-muted-foreground">1+ merged PRs</div>
                  </div>
                  <div className="border rounded-lg p-3">
                    <div className="font-medium text-sm">Core Contributor</div>
                    <div className="text-xs text-muted-foreground">10+ merged PRs</div>
                  </div>
                  <div className="border rounded-lg p-3">
                    <div className="font-medium text-sm">Maintainer</div>
                    <div className="text-xs text-muted-foreground">50+ merged PRs + reviewer</div>
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <h3 className="font-semibold">Rewards</h3>
                <ul className="space-y-2 text-sm">
                  <li>• GitHub profile recognition</li>
                  <li>• Discord role and badges</li>
                  <li>• Access to private contributor channels</li>
                  <li>• Governance token airdrops</li>
                  <li>• Conference speaking opportunities</li>
                  <li>• Early access to new features</li>
                </ul>
              </div>
              <div className="space-y-3">
                <h3 className="font-semibold">Special Programs</h3>
                <div className="space-y-2">
                  <div className="border rounded-lg p-3">
                    <div className="font-medium text-sm">Mentorship Program</div>
                    <div className="text-xs text-muted-foreground">Learn from experienced contributors</div>
                  </div>
                  <div className="border rounded-lg p-3">
                    <div className="font-medium text-sm">Bug Bounty</div>
                    <div className="text-xs text-muted-foreground">Earn rewards for security findings</div>
                  </div>
                  <div className="border rounded-lg p-3">
                    <div className="font-medium text-sm">Grant Program</div>
                    <div className="text-xs text-muted-foreground">Funding for major contributions</div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Support */}
        <Card id="support">
          <CardHeader>
            <CardTitle>Getting Help & Support</CardTitle>
            <CardDescription>
              Where to get help when you need it
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Community Support</h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <MessageSquare className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <div className="font-medium">Discord #contributors</div>
                      <div className="text-sm text-muted-foreground">
                        Real-time chat with other contributors and maintainers
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <GitBranch className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <div className="font-medium">GitHub Discussions</div>
                      <div className="text-sm text-muted-foreground">
                        Ask questions and share ideas with the community
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Users className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <div className="font-medium">Weekly Office Hours</div>
                      <div className="text-sm text-muted-foreground">
                        Direct access to core team members every Friday 2-3 PM UTC
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Technical Resources</h3>
                <ul className="space-y-2 text-sm">
                  <li>• <a href="/installation" className="text-primary hover:underline">Development Setup Guide</a></li>
                  <li>• <a href="/architecture" className="text-primary hover:underline">Architecture Documentation</a></li>
                  <li>• <a href="/api" className="text-primary hover:underline">API Reference</a></li>
                  <li>• <a href="https://github.com/nexus-defi-vault/examples" className="text-primary hover:underline">Code Examples Repository</a></li>
                  <li>• <a href="https://github.com/nexus-defi-vault/rfcs" className="text-primary hover:underline">Request for Comments (RFCs)</a></li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Code of Conduct */}
        <Card>
          <CardHeader>
            <CardTitle>Community Guidelines</CardTitle>
            <CardDescription>
              Our commitment to a welcoming and inclusive community
            </CardDescription>
          </CardHeader>
          <CardContent className="prose prose-slate max-w-none dark:prose-invert">
            <p>
              We are committed to providing a welcoming, inclusive, and harassment-free experience
              for everyone, regardless of gender, sexual orientation, disability, physical appearance,
              body size, race, or religion.
            </p>
            <h3>Our Standards</h3>
            <div className="not-prose grid md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-semibold text-green-600 mb-2">✅ Encouraged Behavior</h4>
                <ul className="text-sm space-y-1">
                  <li>• Be respectful and inclusive</li>
                  <li>• Provide constructive feedback</li>
                  <li>• Help others learn and grow</li>
                  <li>• Focus on what's best for the community</li>
                  <li>• Show empathy and kindness</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-red-600 mb-2">❌ Unacceptable Behavior</h4>
                <ul className="text-sm space-y-1">
                  <li>• Harassment or discriminatory language</li>
                  <li>• Personal attacks or trolling</li>
                  <li>• Spam or off-topic discussions</li>
                  <li>• Sharing of private information</li>
                  <li>• Any illegal or unethical conduct</li>
                </ul>
              </div>
            </div>
            <div className="not-prose mt-4">
              <Alert>
                <Shield className="h-4 w-4" />
                <AlertDescription>
                  <strong>Report Issues:</strong> If you experience or witness unacceptable behavior,
                  please report it to our community moderators at community@nexusvault.org.
                  All reports are handled confidentially.
                </AlertDescription>
              </Alert>
            </div>
          </CardContent>
        </Card>
      </div>
    </WikiLayout>
  )
}
