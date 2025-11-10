
import { WikiLayout } from '@/components/wiki-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { BookOpen, Code, Key, Database, Zap, Shield, Info, ExternalLink } from 'lucide-react'

export default function APIPage() {
  const apiCategories = [
    {
      category: "Authentication",
      icon: <Shield className="h-5 w-5" />,
      description: "User authentication and session management",
      endpoints: [
        { method: "POST", path: "/auth/login", description: "Authenticate user with social provider" },
        { method: "POST", path: "/auth/logout", description: "Terminate user session" },
        { method: "GET", path: "/auth/me", description: "Get current user information" },
        { method: "POST", path: "/auth/refresh", description: "Refresh authentication token" }
      ]
    },
    {
      category: "Wallet Management",
      icon: <Key className="h-5 w-5" />,
      description: "Wallet operations and account management",
      endpoints: [
        { method: "GET", path: "/wallet/accounts", description: "List all user accounts" },
        { method: "POST", path: "/wallet/create", description: "Create new wallet account" },
        { method: "GET", path: "/wallet/{address}/balance", description: "Get account balance" },
        { method: "POST", path: "/wallet/transaction", description: "Submit new transaction" }
      ]
    },
    {
      category: "DeFi Operations",
      icon: <Zap className="h-5 w-5" />,
      description: "DeFi protocol interactions and yield strategies",
      endpoints: [
        { method: "GET", path: "/defi/protocols", description: "List supported DeFi protocols" },
        { method: "POST", path: "/defi/swap", description: "Execute token swap" },
        { method: "GET", path: "/defi/yields", description: "Get available yield strategies" },
        { method: "POST", path: "/defi/stake", description: "Stake tokens in yield strategy" }
      ]
    },
    {
      category: "Guild Management",
      icon: <Database className="h-5 w-5" />,
      description: "Community governance and shared treasury operations",
      endpoints: [
        { method: "GET", path: "/guild/list", description: "List user's guilds" },
        { method: "POST", path: "/guild/create", description: "Create new guild" },
        { method: "GET", path: "/guild/{id}/proposals", description: "Get guild proposals" },
        { method: "POST", path: "/guild/{id}/vote", description: "Submit vote on proposal" }
      ]
    }
  ]

  const sdkExamples = [
    {
      language: "JavaScript",
      code: `import { NexusVault } from '@nexus-defi-vault/sdk';

const vault = new NexusVault({
  apiKey: 'your-api-key',
  network: 'polygon-mainnet'
});

// Initialize wallet
await vault.auth.login('google');

// Get portfolio balance
const balance = await vault.wallet.getBalance();
console.log('Total Balance:', balance.total);

// Execute DeFi strategy
const strategy = await vault.defi.getStrategy('aave-usdc');
await vault.defi.deposit(strategy.id, '1000');`
    },
    {
      language: "Python",
      code: `from nexus_vault import NexusVault

vault = NexusVault(
    api_key='your-api-key',
    network='polygon-mainnet'
)

# Authenticate user
await vault.auth.login('google')

# Get portfolio data
portfolio = await vault.portfolio.get_overview()
print(f"Total Value: {portfolio['total_value']}")

# Create guild proposal
proposal = await vault.guild.create_proposal(
    guild_id='guild-123',
    title='Diversification Strategy',
    description='Propose 20% allocation to ETH staking'
)`
    }
  ]

  return (
    <WikiLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <BookOpen className="h-8 w-8 text-primary" />
            <div>
              <h1 className="text-4xl font-bold">API Documentation</h1>
              <p className="text-lg text-muted-foreground">
                Complete reference for integrating with Nexus DeFi Vault
              </p>
            </div>
          </div>
        </div>

        {/* Getting Started */}
        <Card>
          <CardHeader>
            <CardTitle>Getting Started</CardTitle>
            <CardDescription>
              Quick setup guide for developers
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="prose prose-slate max-w-none dark:prose-invert">
              <p>
                The Nexus DeFi Vault API provides comprehensive access to all platform features,
                from wallet management to DeFi operations and community governance. Our REST API
                uses standard HTTP methods and returns JSON responses.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Base URLs</h3>
                <div className="space-y-2 text-sm">
                  <div className="p-3 bg-muted rounded-lg">
                    <div className="font-medium">Production</div>
                    <code>https://api.nexusvault.org/v1</code>
                  </div>
                  <div className="p-3 bg-muted rounded-lg">
                    <div className="font-medium">Testnet</div>
                    <code>https://testnet-api.nexusvault.org/v1</code>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Authentication</h3>
                <div className="p-3 bg-muted rounded-lg text-sm">
                  <div className="font-medium mb-2">Bearer Token</div>
                  <code>Authorization: Bearer YOUR_API_TOKEN</code>
                </div>
              </div>
            </div>

            <Alert>
              <Info className="h-4 w-4" />
              <AlertDescription>
                <strong>API Keys:</strong> Get your API key from the developer dashboard after creating
                an account. Never expose API keys in client-side code - use server-side implementations.
              </AlertDescription>
            </Alert>
          </CardContent>
        </Card>

        {/* API Endpoints */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold">API Endpoints</h2>
          <div className="space-y-6">
            {apiCategories.map((category, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <div className="p-2 bg-primary/10 text-primary rounded-lg">
                      {category.icon}
                    </div>
                    {category.category}
                  </CardTitle>
                  <CardDescription>{category.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {category.endpoints.map((endpoint, endpointIndex) => (
                      <div key={endpointIndex} className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 transition-colors">
                        <div className="flex items-center gap-3">
                          <Badge variant={
                            endpoint.method === 'GET' ? 'secondary' :
                            endpoint.method === 'POST' ? 'default' :
                            endpoint.method === 'PUT' ? 'outline' :
                            'destructive'
                          }>
                            {endpoint.method}
                          </Badge>
                          <code className="text-sm">{endpoint.path}</code>
                        </div>
                        <span className="text-sm text-muted-foreground">{endpoint.description}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* SDK Examples */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Code className="h-5 w-5" />
              SDK Examples
            </CardTitle>
            <CardDescription>
              Code examples using our official SDKs
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {sdkExamples.map((example, index) => (
              <div key={index} className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">{example.language}</h3>
                  <Badge variant="outline">Official SDK</Badge>
                </div>
                <pre className="bg-muted p-4 rounded-lg text-sm overflow-x-auto">
                  <code>{example.code}</code>
                </pre>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Response Formats */}
        <Card>
          <CardHeader>
            <CardTitle>Response Formats</CardTitle>
            <CardDescription>
              Standard response structures and error handling
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Success Response</h3>
                <pre className="bg-muted p-4 rounded-lg text-sm overflow-x-auto">
                  <code>{`{
  "success": true,
  "data": {
    "balance": {
      "total": "1234.56",
      "currency": "USD",
      "assets": [
        {
          "symbol": "ETH",
          "amount": "2.5",
          "value": "4000.00"
        }
      ]
    }
  },
  "timestamp": "2024-03-15T10:30:00Z"
}`}</code>
                </pre>
              </div>
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Error Response</h3>
                <pre className="bg-muted p-4 rounded-lg text-sm overflow-x-auto">
                  <code>{`{
  "success": false,
  "error": {
    "code": "INSUFFICIENT_BALANCE",
    "message": "Insufficient balance for transaction",
    "details": {
      "required": "100.00",
      "available": "50.00"
    }
  },
  "timestamp": "2024-03-15T10:30:00Z"
}`}</code>
                </pre>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Rate Limits */}
        <Card>
          <CardHeader>
            <CardTitle>Rate Limits & Best Practices</CardTitle>
            <CardDescription>
              Guidelines for responsible API usage
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Rate Limits</h3>
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-3 border rounded">
                    <span>Authentication</span>
                    <Badge variant="outline">5 req/min</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded">
                    <span>Wallet Operations</span>
                    <Badge variant="outline">60 req/min</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded">
                    <span>DeFi Operations</span>
                    <Badge variant="outline">30 req/min</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded">
                    <span>Analytics</span>
                    <Badge variant="outline">100 req/min</Badge>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Best Practices</h3>
                <ul className="space-y-2 text-sm">
                  <li>• Implement exponential backoff for retries</li>
                  <li>• Cache responses when appropriate</li>
                  <li>• Use webhooks for real-time updates</li>
                  <li>• Handle rate limit responses gracefully</li>
                  <li>• Monitor your API usage dashboard</li>
                  <li>• Implement proper error handling</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Webhooks */}
        <Card>
          <CardHeader>
            <CardTitle>Webhooks</CardTitle>
            <CardDescription>
              Real-time notifications for important events
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="prose prose-slate max-w-none dark:prose-invert">
              <p>
                Webhooks allow your application to receive real-time notifications when specific
                events occur in the Nexus DeFi Vault. Configure webhook endpoints in your
                developer dashboard to receive HTTP POST requests.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Available Events</h3>
                <ul className="space-y-2 text-sm">
                  <li>• <code>transaction.confirmed</code> - Transaction confirmed</li>
                  <li>• <code>balance.updated</code> - Account balance changed</li>
                  <li>• <code>strategy.completed</code> - DeFi strategy executed</li>
                  <li>• <code>proposal.created</code> - New guild proposal</li>
                  <li>• <code>vote.cast</code> - Vote submitted</li>
                  <li>• <code>guild.created</code> - New guild formed</li>
                </ul>
              </div>
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Webhook Payload</h3>
                <pre className="bg-muted p-3 rounded-lg text-sm overflow-x-auto">
                  <code>{`{
  "event": "transaction.confirmed",
  "timestamp": "2024-03-15T10:30:00Z",
  "data": {
    "transaction_id": "tx_123",
    "from": "0x...",
    "to": "0x...",
    "amount": "100.00",
    "token": "USDC"
  }
}`}</code>
                </pre>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Support & Resources */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ExternalLink className="h-5 w-5" />
              Support & Resources
            </CardTitle>
            <CardDescription>
              Additional resources for developers
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="border rounded-lg p-4">
                <h3 className="font-semibold mb-2">Developer Portal</h3>
                <p className="text-sm text-muted-foreground mb-3">
                  Manage API keys, view usage analytics, configure webhooks
                </p>
                <Badge variant="outline">Coming Soon</Badge>
              </div>
              <div className="border rounded-lg p-4">
                <h3 className="font-semibold mb-2">Postman Collection</h3>
                <p className="text-sm text-muted-foreground mb-3">
                  Pre-configured API requests for testing and development
                </p>
                <Badge variant="outline">Available</Badge>
              </div>
              <div className="border rounded-lg p-4">
                <h3 className="font-semibold mb-2">Discord Community</h3>
                <p className="text-sm text-muted-foreground mb-3">
                  Join our developer community for support and discussions
                </p>
                <Badge variant="outline">Active</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </WikiLayout>
  )
}
