
import { WikiLayout } from '@/components/wiki-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Users, Crown, Home, Building, Vote, Shield, Coins, Star, Info } from 'lucide-react'

export default function GovernancePage() {
  const guildTypes = [
    {
      name: "Family",
      icon: <Home className="h-6 w-6" />,
      description: "Small, trusted groups for personal treasury management",
      maxMembers: "3-7",
      votingThreshold: "Simple majority (51%)",
      useCases: ["Joint savings", "Family investments", "Shared expenses"],
      status: "Alpha",
      color: "bg-green-500"
    },
    {
      name: "Neighborhood",
      icon: <Building className="h-6 w-6" />,
      description: "Medium-sized communities with shared interests",
      maxMembers: "8-25",
      votingThreshold: "Supermajority (67%)",
      useCases: ["Investment clubs", "Creator collectives", "Professional groups"],
      status: "Planning",
      color: "bg-blue-500"
    },
    {
      name: "Syndicate",
      icon: <Crown className="h-6 w-6" />,
      description: "Large organizations with formal governance structures",
      maxMembers: "25+",
      votingThreshold: "Configurable (51-90%)",
      useCases: ["DAOs", "Investment funds", "Corporate treasuries"],
      status: "Research",
      color: "bg-purple-500"
    }
  ]

  const governanceFeatures = [
    {
      feature: "Proposal System",
      description: "Submit and vote on treasury actions and strategy changes",
      status: "Development",
      icon: <Vote className="h-5 w-5" />
    },
    {
      feature: "Multi-Signature Execution",
      description: "Require multiple approvals for high-value transactions",
      status: "Alpha",
      icon: <Shield className="h-5 w-5" />
    },
    {
      feature: "Reputation System",
      description: "Member reputation affects voting weight and proposal rights",
      status: "Planning",
      icon: <Star className="h-5 w-5" />
    },
    {
      feature: "Treasury Analytics",
      description: "Detailed reporting and performance tracking for guild assets",
      status: "Development",
      icon: <Coins className="h-5 w-5" />
    }
  ]

  const ceremonyElements = [
    {
      ceremony: "Guild Formation Ritual",
      description: "Sacred process for establishing new guilds with intention setting",
      elements: ["Founding charter creation", "Member commitment ceremony", "Treasury blessing"]
    },
    {
      ceremony: "Proposal Invocation",
      description: "Formal process for introducing new proposals with community reflection",
      elements: ["Problem identification", "Solution meditation", "Community consultation"]
    },
    {
      ceremony: "Decision Ratification",
      description: "Community celebration of collective decisions and their implementation",
      elements: ["Vote confirmation", "Implementation blessing", "Impact dedication"]
    },
    {
      ceremony: "Treasury Stewardship",
      description: "Regular ceremonies to honor the collective stewardship of shared resources",
      elements: ["Performance reflection", "Gratitude expression", "Future visioning"]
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
              <h1 className="text-4xl font-bold">Governance Framework</h1>
              <p className="text-lg text-muted-foreground">
                Community-driven governance through the Guild System
              </p>
            </div>
          </div>
        </div>

        {/* Guild System Overview */}
        <Card>
          <CardHeader>
            <CardTitle>The Guild System</CardTitle>
            <CardDescription>
              A revolutionary approach to community governance and collective treasury management
            </CardDescription>
          </CardHeader>
          <CardContent className="prose prose-slate max-w-none dark:prose-invert">
            <p>
              The Nexus Guild System transforms traditional DAO governance by introducing
              <strong> hierarchical, purpose-driven communities</strong> that scale from intimate
              family groups to large organizational syndicates. Each guild type has its own
              governance mechanics, voting structures, and ceremonial frameworks designed to
              foster authentic community engagement.
            </p>
            <div className="not-prose mt-6">
              <Alert>
                <Info className="h-4 w-4" />
                <AlertDescription>
                  <strong>Unique Innovation:</strong> Our guild system combines traditional governance
                  with ceremonial frameworks, creating meaningful rituals around collective decision-making
                  and resource stewardship.
                </AlertDescription>
              </Alert>
            </div>
          </CardContent>
        </Card>

        {/* Guild Types */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold">Guild Types & Structures</h2>
          <div className="space-y-6">
            {guildTypes.map((guild, index) => (
              <Card key={index} className="border-l-4" style={{borderLeftColor: guild.color.replace('bg-', '').replace('-500', '')}}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 ${guild.color} text-white rounded-lg`}>
                        {guild.icon}
                      </div>
                      <div>
                        <CardTitle className="text-xl">{guild.name}</CardTitle>
                        <CardDescription>{guild.description}</CardDescription>
                      </div>
                    </div>
                    <Badge variant={
                      guild.status === 'Alpha' ? 'default' :
                      guild.status === 'Planning' ? 'secondary' :
                      guild.status === 'Research' ? 'outline' :
                      'secondary'
                    }>
                      {guild.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-3 gap-6">
                    <div>
                      <h4 className="font-semibold mb-2">Structure</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• Members: {guild.maxMembers}</li>
                        <li>• Voting: {guild.votingThreshold}</li>
                        <li>• Status: {guild.status}</li>
                      </ul>
                    </div>
                    <div className="md:col-span-2">
                      <h4 className="font-semibold mb-2">Common Use Cases</h4>
                      <div className="flex flex-wrap gap-2">
                        {guild.useCases.map((useCase, useCaseIndex) => (
                          <Badge key={useCaseIndex} variant="outline" className="text-xs">
                            {useCase}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Governance Features */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Vote className="h-5 w-5" />
              Core Governance Features
            </CardTitle>
            <CardDescription>
              Advanced tools for community decision-making and treasury management
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              {governanceFeatures.map((item, index) => (
                <div key={index} className="border rounded-lg p-4">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="p-2 bg-primary/10 text-primary rounded-lg">
                      {item.icon}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold">{item.feature}</h3>
                        <Badge variant={
                          item.status === 'Alpha' ? 'default' :
                          item.status === 'Development' ? 'outline' :
                          'secondary'
                        }>
                          {item.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Ceremonial Framework */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Star className="h-5 w-5" />
              Ceremonial Governance Framework
            </CardTitle>
            <CardDescription>
              Rituals and ceremonies that create meaningful community engagement
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="prose prose-slate max-w-none dark:prose-invert">
              <p>
                Drawing from ancient wisdom traditions and modern organizational psychology,
                our ceremonial framework transforms mundane governance tasks into meaningful
                community rituals. These ceremonies foster deeper engagement, shared purpose,
                and collective responsibility.
              </p>
            </div>

            <div className="space-y-4">
              {ceremonyElements.map((ceremony, index) => (
                <div key={index} className="border rounded-lg p-4">
                  <h3 className="font-semibold text-lg mb-2">{ceremony.ceremony}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{ceremony.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {ceremony.elements.map((element, elementIndex) => (
                      <Badge key={elementIndex} variant="outline" className="text-xs">
                        {element}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Voting Mechanisms */}
        <Card>
          <CardHeader>
            <CardTitle>Voting Mechanisms & Decision Making</CardTitle>
            <CardDescription>
              Flexible voting systems adapted to different guild types and decision complexity
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Voting Types</h3>
                <div className="space-y-3">
                  <div className="border rounded-lg p-3">
                    <h4 className="font-medium">Simple Majority</h4>
                    <p className="text-sm text-muted-foreground">
                      For routine decisions and family guild operations (51% threshold)
                    </p>
                  </div>
                  <div className="border rounded-lg p-3">
                    <h4 className="font-medium">Supermajority</h4>
                    <p className="text-sm text-muted-foreground">
                      For significant changes and neighborhood guild decisions (67% threshold)
                    </p>
                  </div>
                  <div className="border rounded-lg p-3">
                    <h4 className="font-medium">Unanimous Consent</h4>
                    <p className="text-sm text-muted-foreground">
                      For constitutional changes and critical security updates (100% threshold)
                    </p>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Decision Categories</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between p-2 border rounded">
                    <span>Treasury Operations (&lt;10% of funds)</span>
                    <Badge variant="outline">Simple</Badge>
                  </div>
                  <div className="flex items-center justify-between p-2 border rounded">
                    <span>Strategic Investments (10-30% of funds)</span>
                    <Badge variant="secondary">Super</Badge>
                  </div>
                  <div className="flex items-center justify-between p-2 border rounded">
                    <span>Major Restructuring (&gt;30% of funds)</span>
                    <Badge>Unanimous</Badge>
                  </div>
                  <div className="flex items-center justify-between p-2 border rounded">
                    <span>Constitutional Changes</span>
                    <Badge>Unanimous</Badge>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Reputation System */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Star className="h-5 w-5" />
              Reputation & Contribution Tracking
            </CardTitle>
            <CardDescription>
              Dynamic system for recognizing member contributions and adjusting governance participation
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-3 gap-6">
              <div className="space-y-3">
                <h3 className="font-semibold">Reputation Factors</h3>
                <ul className="text-sm space-y-2">
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span>Proposal quality and success rate</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span>Voting participation consistency</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span>Treasury contribution history</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span>Community service and support</span>
                  </li>
                </ul>
              </div>
              <div className="space-y-3">
                <h3 className="font-semibold">Reputation Levels</h3>
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-2 border rounded">
                    <span className="text-sm">Novice (0-100)</span>
                    <div className="w-16 h-2 bg-gray-200 rounded">
                      <div className="w-1/4 h-full bg-yellow-400 rounded"></div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-2 border rounded">
                    <span className="text-sm">Member (100-500)</span>
                    <div className="w-16 h-2 bg-gray-200 rounded">
                      <div className="w-1/2 h-full bg-green-400 rounded"></div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-2 border rounded">
                    <span className="text-sm">Steward (500-1000)</span>
                    <div className="w-16 h-2 bg-gray-200 rounded">
                      <div className="w-3/4 h-full bg-blue-400 rounded"></div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-2 border rounded">
                    <span className="text-sm">Elder (1000+)</span>
                    <div className="w-16 h-2 bg-gray-200 rounded">
                      <div className="w-full h-full bg-purple-400 rounded"></div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <h3 className="font-semibold">Benefits</h3>
                <ul className="text-sm space-y-2">
                  <li className="flex items-center gap-2">
                    <Crown className="h-3 w-3 text-yellow-500" />
                    <span>Enhanced voting weight</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Crown className="h-3 w-3 text-yellow-500" />
                    <span>Proposal creation rights</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Crown className="h-3 w-3 text-yellow-500" />
                    <span>Ceremonial roles access</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Crown className="h-3 w-3 text-yellow-500" />
                    <span>Treasury management permissions</span>
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Technical Implementation */}
        <Card>
          <CardHeader>
            <CardTitle>Technical Implementation</CardTitle>
            <CardDescription>
              Smart contract architecture supporting flexible governance systems
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <pre className="bg-muted p-4 rounded-lg text-sm overflow-x-auto">
              <code>{`// Guild governance smart contract structure
contract NexusGuild is AccessControl, ReentrancyGuard {
    enum GuildType { FAMILY, NEIGHBORHOOD, SYNDICATE }
    enum ProposalState { PENDING, ACTIVE, DEFEATED, SUCCEEDED, EXECUTED }

    struct Guild {
        GuildType guildType;
        uint256 memberCount;
        uint256 votingThreshold;
        mapping(address => uint256) memberReputation;
        mapping(uint256 => Proposal) proposals;
    }

    struct Proposal {
        uint256 id;
        address proposer;
        string description;
        uint256 forVotes;
        uint256 againstVotes;
        uint256 startTime;
        uint256 endTime;
        ProposalState state;
    }

    // Ceremonial events
    event GuildFormed(uint256 indexed guildId, GuildType guildType);
    event ProposalCreated(uint256 indexed proposalId, address indexed proposer);
    event VoteCast(uint256 indexed proposalId, address indexed voter, bool support);
    event ProposalExecuted(uint256 indexed proposalId);
}`}</code>
            </pre>

            <Alert>
              <Info className="h-4 w-4" />
              <AlertDescription>
                <strong>Smart Contract Security:</strong> All governance contracts undergo formal verification
                and multi-party audits. Emergency pause mechanisms protect against unexpected vulnerabilities.
              </AlertDescription>
            </Alert>
          </CardContent>
        </Card>
      </div>
    </WikiLayout>
  )
}
