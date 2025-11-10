
import { WikiLayout } from '@/components/wiki-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Code, Package, Download, BookOpen, Zap, Shield, Info } from 'lucide-react'

export default function SDKPage() {
  const sdkLanguages = [
    {
      language: "JavaScript/TypeScript",
      status: "Stable",
      version: "1.2.0",
      features: ["Full API coverage", "TypeScript definitions", "React hooks", "Next.js integration"],
      installation: "npm install @nexus-defi-vault/sdk",
      documentation: "https://docs.nexusvault.org/sdk/js"
    },
    {
      language: "Python",
      status: "Stable",
      version: "1.1.0",
      features: ["Async/await support", "Pandas integration", "Jupyter notebook examples", "CLI tools"],
      installation: "pip install nexus-defi-vault",
      documentation: "https://docs.nexusvault.org/sdk/python"
    },
    {
      language: "Go",
      status: "Beta",
      version: "0.8.0",
      features: ["High performance", "Concurrent operations", "gRPC support", "Cloud integration"],
      installation: "go get github.com/nexus-defi-vault/go-sdk",
      documentation: "https://docs.nexusvault.org/sdk/go"
    },
    {
      language: "Rust",
      status: "Alpha",
      version: "0.3.0",
      features: ["Memory safety", "WebAssembly target", "Native performance", "Crypto primitives"],
      installation: "cargo add nexus-defi-vault",
      documentation: "https://docs.nexusvault.org/sdk/rust"
    }
  ]

  const codeExamples = [
    {
      title: "Basic Wallet Operations",
      language: "typescript",
      code: `import { NexusVault, ChainId } from '@nexus-defi-vault/sdk';

// Initialize the SDK
const vault = new NexusVault({
  apiKey: process.env.NEXUS_API_KEY,
  network: ChainId.POLYGON_MAINNET,
  environment: 'production'
});

// Authenticate user
await vault.auth.loginWithGoogle();

// Get wallet balance
const balance = await vault.wallet.getBalance();
console.log('Total balance:', balance.total);

// Get portfolio overview
const portfolio = await vault.portfolio.getOverview();
console.log('Assets:', portfolio.assets);`
    },
    {
      title: "DeFi Operations",
      language: "typescript",
      code: `// Get available yield strategies
const strategies = await vault.defi.getStrategies({
  minApy: 5,
  riskLevel: 'medium',
  chains: [ChainId.ETHEREUM, ChainId.POLYGON]
});

// Execute a strategy
const strategy = strategies[0];
const result = await vault.defi.deposit({
  strategyId: strategy.id,
  amount: '1000',
  token: 'USDC'
});

// Set up recurring investment
await vault.automation.createSchedule({
  type: 'dca',
  amount: '100',
  frequency: 'weekly',
  strategy: strategy.id
});`
    },
    {
      title: "Guild Management",
      language: "typescript",
      code: `// Create a new guild
const guild = await vault.guild.create({
  name: 'DeFi Innovators',
  type: 'neighborhood',
  description: 'A community focused on DeFi innovation',
  votingThreshold: 67,
  maxMembers: 25
});

// Create a proposal
const proposal = await vault.guild.createProposal({
  guildId: guild.id,
  title: 'Diversification Strategy',
  description: 'Allocate 20% of treasury to ETH staking',
  actions: [
    {
      type: 'transfer',
      to: '0x...',
      amount: '1000',
      token: 'USDC'
    }
  ]
});

// Vote on proposal
await vault.guild.vote({
  proposalId: proposal.id,
  vote: 'for',
  reason: 'This aligns with our risk management strategy'
});`
    },
    {
      title: "Event Handling & Webhooks",
      language: "typescript",
      code: `// Subscribe to real-time events
vault.events.subscribe('transaction.confirmed', (event) => {
  console.log('Transaction confirmed:', event.data.transactionId);
  // Update UI, send notifications, etc.
});

// Handle webhook events (in your server)
import { verifyWebhookSignature } from '@nexus-defi-vault/sdk';

app.post('/webhooks/nexus', (req, res) => {
  const signature = req.headers['nexus-signature'];

  if (!verifyWebhookSignature(req.body, signature, process.env.WEBHOOK_SECRET)) {
    return res.status(401).send('Invalid signature');
  }

  const event = req.body;

  switch (event.type) {
    case 'balance.updated':
      handleBalanceUpdate(event.data);
      break;
    case 'proposal.created':
      handleNewProposal(event.data);
      break;
  }

  res.status(200).send('OK');
});`
    }
  ]

  const integrationGuides = [
    {
      framework: "React",
      description: "Complete integration with React applications",
      features: ["Custom hooks", "Context providers", "Component library"],
      complexity: "Easy"
    },
    {
      framework: "Next.js",
      description: "Server-side rendering and API routes",
      features: ["SSR support", "API route handlers", "Middleware integration"],
      complexity: "Easy"
    },
    {
      framework: "Vue.js",
      description: "Vue 3 composition API integration",
      features: ["Composables", "Reactive state", "Plugin system"],
      complexity: "Medium"
    },
    {
      framework: "FastAPI",
      description: "Python web framework integration",
      features: ["Async operations", "OpenAPI docs", "Background tasks"],
      complexity: "Medium"
    },
    {
      framework: "Express.js",
      description: "Node.js backend integration",
      features: ["Middleware", "Route handlers", "Error handling"],
      complexity: "Easy"
    },
    {
      framework: "Django",
      description: "Full-stack Django integration",
      features: ["Model integration", "Admin interface", "Template tags"],
      complexity: "Hard"
    }
  ]

  return (
    <WikiLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Package className="h-8 w-8 text-primary" />
            <div>
              <h1 className="text-4xl font-bold">SDK Documentation</h1>
              <p className="text-lg text-muted-foreground">
                Official SDKs for integrating with Nexus DeFi Vault
              </p>
            </div>
          </div>
        </div>

        {/* Overview */}
        <Card>
          <CardHeader>
            <CardTitle>SDK Overview</CardTitle>
            <CardDescription>
              Official SDKs providing type-safe, developer-friendly access to all platform features
            </CardDescription>
          </CardHeader>
          <CardContent className="prose prose-slate max-w-none dark:prose-invert">
            <p>
              Our SDKs provide complete access to the Nexus DeFi Vault platform through simple,
              well-documented APIs. Built with developer experience in mind, each SDK includes
              comprehensive type definitions, error handling, and extensive examples.
            </p>
            <div className="not-prose grid md:grid-cols-3 gap-4 mt-6">
              <div className="border rounded-lg p-4">
                <Shield className="h-8 w-8 text-primary mb-2" />
                <h3 className="font-semibold">Type Safe</h3>
                <p className="text-sm text-muted-foreground">
                  Full TypeScript definitions with comprehensive error handling
                </p>
              </div>
              <div className="border rounded-lg p-4">
                <Zap className="h-8 w-8 text-primary mb-2" />
                <h3 className="font-semibold">High Performance</h3>
                <p className="text-sm text-muted-foreground">
                  Optimized for speed with caching and request batching
                </p>
              </div>
              <div className="border rounded-lg p-4">
                <BookOpen className="h-8 w-8 text-primary mb-2" />
                <h3 className="font-semibold">Well Documented</h3>
                <p className="text-sm text-muted-foreground">
                  Comprehensive docs with examples and best practices
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Available SDKs */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold">Available SDKs</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {sdkLanguages.map((sdk, index) => (
              <Card key={index}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xl">{sdk.language}</CardTitle>
                    <div className="flex items-center gap-2">
                      <Badge variant={
                        sdk.status === 'Stable' ? 'default' :
                        sdk.status === 'Beta' ? 'secondary' :
                        'outline'
                      }>
                        {sdk.status}
                      </Badge>
                      <Badge variant="outline">v{sdk.version}</Badge>
                    </div>
                  </div>
                  <CardDescription>
                    Official {sdk.language} SDK for Nexus DeFi Vault
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-sm mb-2">Key Features:</h4>
                    <div className="flex flex-wrap gap-1">
                      {sdk.features.map((feature, featureIndex) => (
                        <Badge key={featureIndex} variant="outline" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-semibold text-sm">Installation:</h4>
                    <code className="block text-xs bg-muted p-2 rounded">
                      {sdk.installation}
                    </code>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Code Examples */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold">Code Examples</h2>
          <div className="space-y-8">
            {codeExamples.map((example, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Code className="h-5 w-5" />
                    {example.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <pre className="bg-muted p-4 rounded-lg text-sm overflow-x-auto">
                    <code>{example.code}</code>
                  </pre>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Framework Integration */}
        <Card>
          <CardHeader>
            <CardTitle>Framework Integration Guides</CardTitle>
            <CardDescription>
              Step-by-step guides for popular frameworks and platforms
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {integrationGuides.map((guide, index) => (
                <div key={index} className="border rounded-lg p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold">{guide.framework}</h3>
                    <Badge variant={
                      guide.complexity === 'Easy' ? 'secondary' :
                      guide.complexity === 'Medium' ? 'outline' :
                      'default'
                    }>
                      {guide.complexity}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{guide.description}</p>
                  <div>
                    <h4 className="font-semibold text-xs mb-2">Includes:</h4>
                    <ul className="text-xs space-y-1">
                      {guide.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center gap-2">
                          <div className="w-1 h-1 bg-primary rounded-full" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Configuration */}
        <Card>
          <CardHeader>
            <CardTitle>SDK Configuration</CardTitle>
            <CardDescription>
              Essential configuration options and best practices
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Basic Configuration</h3>
                <pre className="bg-muted p-4 rounded-lg text-sm overflow-x-auto">
                  <code>{`const vault = new NexusVault({
  // Required
  apiKey: 'your-api-key',

  // Network configuration
  network: ChainId.POLYGON_MAINNET,
  environment: 'production', // 'testnet' | 'production'

  // Optional configurations
  timeout: 30000,
  retries: 3,
  rateLimit: {
    requests: 100,
    window: 60000 // 1 minute
  },

  // Advanced options
  customEndpoint: 'https://custom-api.example.com',
  userAgent: 'MyApp/1.0.0',
  debug: false
});`}</code>
                </pre>
              </div>
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Environment Variables</h3>
                <div className="space-y-3 text-sm">
                  <div className="border rounded-lg p-3">
                    <code className="font-medium">NEXUS_API_KEY</code>
                    <div className="text-muted-foreground">Your API key (required)</div>
                  </div>
                  <div className="border rounded-lg p-3">
                    <code className="font-medium">NEXUS_ENVIRONMENT</code>
                    <div className="text-muted-foreground">testnet or production</div>
                  </div>
                  <div className="border rounded-lg p-3">
                    <code className="font-medium">NEXUS_WEBHOOK_SECRET</code>
                    <div className="text-muted-foreground">For webhook verification</div>
                  </div>
                  <div className="border rounded-lg p-3">
                    <code className="font-medium">NEXUS_DEBUG</code>
                    <div className="text-muted-foreground">Enable debug logging</div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Error Handling */}
        <Card>
          <CardHeader>
            <CardTitle>Error Handling & Best Practices</CardTitle>
            <CardDescription>
              Robust error handling and SDK best practices
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Error Types</h3>
                <pre className="bg-muted p-4 rounded-lg text-sm overflow-x-auto">
                  <code>{`try {
  const result = await vault.defi.deposit({
    strategyId: 'strategy-123',
    amount: '1000',
    token: 'USDC'
  });
} catch (error) {
  if (error instanceof NexusAPIError) {
    switch (error.code) {
      case 'INSUFFICIENT_BALANCE':
        console.log('Not enough balance');
        break;
      case 'INVALID_STRATEGY':
        console.log('Strategy not found');
        break;
      case 'RATE_LIMIT_EXCEEDED':
        console.log('Too many requests');
        break;
      default:
        console.log('API Error:', error.message);
    }
  } else if (error instanceof NetworkError) {
    console.log('Network issue:', error.message);
  } else {
    console.log('Unexpected error:', error);
  }
}`}</code>
                </pre>
              </div>
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Best Practices</h3>
                <ul className="space-y-2 text-sm">
                  <li>• Always handle API errors gracefully</li>
                  <li>• Implement exponential backoff for retries</li>
                  <li>• Cache responses when appropriate</li>
                  <li>• Use environment variables for configuration</li>
                  <li>• Validate user input before API calls</li>
                  <li>• Monitor your API usage and rate limits</li>
                  <li>• Keep SDKs updated to latest versions</li>
                  <li>• Use TypeScript for better error catching</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Testing */}
        <Card>
          <CardHeader>
            <CardTitle>Testing & Development</CardTitle>
            <CardDescription>
              Tools and strategies for testing your integration
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="prose prose-slate max-w-none dark:prose-invert">
              <h3>Testnet Environment</h3>
              <p>
                Use our testnet environment for development and testing without risking real funds.
                All SDK methods work identically on testnet and mainnet.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Mock Testing</h3>
                <pre className="bg-muted p-4 rounded-lg text-sm overflow-x-auto">
                  <code>{`// Jest example
import { NexusVault } from '@nexus-defi-vault/sdk';
import { mockVault } from '@nexus-defi-vault/sdk/testing';

describe('Portfolio Service', () => {
  let vault: NexusVault;

  beforeEach(() => {
    vault = mockVault({
      balance: {
        total: '1000',
        assets: [
          { symbol: 'ETH', amount: '1', value: '2000' }
        ]
      }
    });
  });

  it('should get portfolio balance', async () => {
    const balance = await vault.wallet.getBalance();
    expect(balance.total).toBe('1000');
  });
});`}</code>
                </pre>
              </div>
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Integration Testing</h3>
                <ul className="space-y-2 text-sm">
                  <li>• Use testnet API keys for integration tests</li>
                  <li>• Test error conditions and edge cases</li>
                  <li>• Verify webhook handling in staging</li>
                  <li>• Load test with realistic usage patterns</li>
                  <li>• Monitor performance and response times</li>
                  <li>• Test multi-chain operations thoroughly</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Migration & Updates */}
        <Alert>
          <Info className="h-4 w-4" />
          <AlertDescription>
            <strong>Stay Updated:</strong> We regularly release SDK updates with new features,
            performance improvements, and bug fixes. Subscribe to our developer newsletter
            or watch our GitHub repositories for the latest updates.
          </AlertDescription>
        </Alert>
      </div>
    </WikiLayout>
  )
}
