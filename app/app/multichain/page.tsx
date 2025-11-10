
import { WikiLayout } from '@/components/wiki-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Globe, Link, Zap, Shield, CheckCircle, ArrowLeftRight, Network, Info } from 'lucide-react'

export default function MultiChainPage() {
  const supportedChains = [
    {
      name: "Ethereum",
      symbol: "ETH",
      status: "Production",
      chainId: 1,
      features: ["Native DeFi protocols", "Account abstraction", "Layer 2 scaling"],
      color: "bg-blue-500"
    },
    {
      name: "Polygon",
      symbol: "MATIC",
      status: "Production",
      chainId: 137,
      features: ["Low gas fees", "Fast transactions", "Ethereum compatibility"],
      color: "bg-purple-500"
    },
    {
      name: "Arbitrum",
      symbol: "ARB",
      status: "Beta",
      chainId: 42161,
      features: ["Optimistic rollup", "Ethereum security", "DeFi ecosystem"],
      color: "bg-cyan-500"
    },
    {
      name: "Solana",
      symbol: "SOL",
      status: "Development",
      chainId: 101,
      features: ["High throughput", "Low latency", "Growing DeFi scene"],
      color: "bg-green-500"
    },
    {
      name: "Base",
      symbol: "BASE",
      status: "Planned",
      chainId: 8453,
      features: ["Coinbase integration", "Developer-friendly", "Growing adoption"],
      color: "bg-blue-600"
    },
    {
      name: "Avalanche",
      symbol: "AVAX",
      status: "Planned",
      chainId: 43114,
      features: ["Fast finality", "Custom subnets", "DeFi innovation"],
      color: "bg-red-500"
    }
  ]

  const bridgeProtocols = [
    {
      name: "LayerZero",
      description: "Omnichain interoperability protocol",
      useCases: ["Cross-chain messaging", "Token transfers", "Protocol communication"],
      status: "Integrated"
    },
    {
      name: "Axelar",
      description: "Decentralized network connecting blockchains",
      useCases: ["General message passing", "Token bridging", "dApp communication"],
      status: "Integrated"
    },
    {
      name: "Wormhole",
      description: "Multi-chain messaging protocol",
      useCases: ["Asset transfers", "Cross-chain governance", "Data relay"],
      status: "Planned"
    }
  ]

  const crossChainFeatures = [
    {
      feature: "Unified Portfolio View",
      description: "Single dashboard showing assets across all supported chains",
      status: "Live"
    },
    {
      feature: "Cross-Chain Swaps",
      description: "Direct token swaps between different blockchain networks",
      status: "Beta"
    },
    {
      feature: "Multi-Chain Yield Strategies",
      description: "Automated strategies spanning multiple chains for optimal yields",
      status: "Development"
    },
    {
      feature: "Cross-Chain Governance",
      description: "Guild voting and proposals across different networks",
      status: "Planned"
    }
  ]

  return (
    <WikiLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Globe className="h-8 w-8 text-primary" />
            <div>
              <h1 className="text-4xl font-bold">Multi-Chain Support</h1>
              <p className="text-lg text-muted-foreground">
                Seamless operation across multiple blockchain networks
              </p>
            </div>
          </div>
        </div>

        {/* Multi-Chain Overview */}
        <Card>
          <CardHeader>
            <CardTitle>Multi-Chain Architecture</CardTitle>
            <CardDescription>
              Building a unified DeFi experience across blockchain ecosystems
            </CardDescription>
          </CardHeader>
          <CardContent className="prose prose-slate max-w-none dark:prose-invert">
            <p>
              Nexus DeFi Vault's multi-chain architecture enables users to interact with DeFi protocols
              across multiple blockchain networks through a single, unified interface. Our approach
              prioritizes security, user experience, and protocol interoperability.
            </p>
            <div className="not-prose grid md:grid-cols-3 gap-4 mt-6">
              <div className="border rounded-lg p-4">
                <Network className="h-8 w-8 text-primary mb-2" />
                <h3 className="font-semibold">Unified Interface</h3>
                <p className="text-sm text-muted-foreground">
                  Single dashboard for managing assets across all supported chains
                </p>
              </div>
              <div className="border rounded-lg p-4">
                <ArrowLeftRight className="h-8 w-8 text-primary mb-2" />
                <h3 className="font-semibold">Cross-Chain Operations</h3>
                <p className="text-sm text-muted-foreground">
                  Seamless asset transfers and interactions between networks
                </p>
              </div>
              <div className="border rounded-lg p-4">
                <Shield className="h-8 w-8 text-primary mb-2" />
                <h3 className="font-semibold">Security First</h3>
                <p className="text-sm text-muted-foreground">
                  Consistent security model across all supported blockchains
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Supported Chains */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold">Supported Blockchain Networks</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {supportedChains.map((chain, index) => (
              <Card key={index} className="border-l-4" style={{borderLeftColor: chain.color.replace('bg-', '').replace('-500', '')}}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 ${chain.color} rounded-full flex items-center justify-center text-white font-bold`}>
                        {chain.symbol.slice(0, 2)}
                      </div>
                      <div>
                        <CardTitle className="text-lg">{chain.name}</CardTitle>
                        <p className="text-sm text-muted-foreground">Chain ID: {chain.chainId}</p>
                      </div>
                    </div>
                    <Badge variant={
                      chain.status === 'Production' ? 'default' :
                      chain.status === 'Beta' ? 'secondary' :
                      chain.status === 'Development' ? 'outline' :
                      'secondary'
                    }>
                      {chain.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <h4 className="font-semibold text-sm">Key Features:</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      {chain.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center gap-2">
                          <CheckCircle className="h-3 w-3 text-green-500" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Cross-Chain Bridge Protocols */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Link className="h-5 w-5" />
              Bridge Protocol Integration
            </CardTitle>
            <CardDescription>
              Secure cross-chain communication and asset transfers
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {bridgeProtocols.map((protocol, index) => (
                <div key={index} className="border rounded-lg p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-semibold text-lg">{protocol.name}</h3>
                      <p className="text-sm text-muted-foreground">{protocol.description}</p>
                    </div>
                    <Badge variant={protocol.status === 'Integrated' ? 'default' : 'secondary'}>
                      {protocol.status}
                    </Badge>
                  </div>
                  <div>
                    <h4 className="font-medium text-sm mb-2">Use Cases:</h4>
                    <div className="flex flex-wrap gap-2">
                      {protocol.useCases.map((useCase, useCaseIndex) => (
                        <Badge key={useCaseIndex} variant="outline" className="text-xs">
                          {useCase}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Cross-Chain Features */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ArrowLeftRight className="h-5 w-5" />
              Cross-Chain Features
            </CardTitle>
            <CardDescription>
              Advanced capabilities enabled by multi-chain architecture
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {crossChainFeatures.map((item, index) => (
                <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <h3 className="font-semibold">{item.feature}</h3>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                  <Badge variant={
                    item.status === 'Live' ? 'default' :
                    item.status === 'Beta' ? 'secondary' :
                    item.status === 'Development' ? 'outline' :
                    'secondary'
                  }>
                    {item.status}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Technical Implementation */}
        <Card>
          <CardHeader>
            <CardTitle>Technical Implementation</CardTitle>
            <CardDescription>
              How we achieve seamless multi-chain functionality
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Chain Abstraction Layer</h3>
                <pre className="bg-muted p-3 rounded-lg text-sm overflow-x-auto">
                  <code>{`interface IChainAdapter {
  function getBalance(address token) external view returns (uint256);
  function transfer(address to, uint256 amount) external;
  function swap(address tokenA, address tokenB, uint256 amount) external;
  function bridge(uint256 destChainId, address token, uint256 amount) external;
}

contract EthereumAdapter is IChainAdapter {
  // Ethereum-specific implementation
}

contract PolygonAdapter is IChainAdapter {
  // Polygon-specific implementation
}`}</code>
                </pre>
              </div>
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Multi-Chain Routing</h3>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Automatic chain selection for optimal gas</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Liquidity aggregation across chains</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Cross-chain MEV protection</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Unified transaction history</span>
                  </li>
                </ul>
              </div>
            </div>

            <Alert>
              <Info className="h-4 w-4" />
              <AlertDescription>
                <strong>Gas Optimization:</strong> Our smart routing automatically selects the most cost-effective
                chain for each operation, considering gas prices, liquidity, and transaction complexity.
              </AlertDescription>
            </Alert>
          </CardContent>
        </Card>

        {/* Chain-Specific Features */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold">Chain-Specific Optimizations</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs font-bold">E</div>
                  Ethereum Optimizations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li>• ERC-4337 Account Abstraction for gasless transactions</li>
                  <li>• Integration with major DeFi protocols (Uniswap, Aave, Compound)</li>
                  <li>• MEV protection through private mempools</li>
                  <li>• Layer 2 scaling solutions (Arbitrum, Optimism)</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center text-white text-xs font-bold">P</div>
                  Polygon Optimizations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li>• Low-cost transactions for frequent operations</li>
                  <li>• Fast block times for quick confirmations</li>
                  <li>• Native MATIC staking integration</li>
                  <li>• Polygon-specific DeFi protocol support</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white text-xs font-bold">S</div>
                  Solana Optimizations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li>• High-throughput transaction processing</li>
                  <li>• Native SPL token support</li>
                  <li>• Integration with Solana DeFi ecosystem</li>
                  <li>• Optimized for frequent trading strategies</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-cyan-500 rounded-full flex items-center justify-center text-white text-xs font-bold">A</div>
                  Arbitrum Optimizations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li>• Ethereum security with reduced gas costs</li>
                  <li>• Optimistic rollup technology</li>
                  <li>• Full Ethereum Virtual Machine compatibility</li>
                  <li>• Growing DeFi ecosystem integration</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Future Roadmap */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="h-5 w-5" />
              Multi-Chain Roadmap
            </CardTitle>
            <CardDescription>
              Planned expansions and improvements to our multi-chain support
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="border rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold">Q1 2025: Enhanced Bridge Integration</h3>
                  <Badge variant="outline">Planned</Badge>
                </div>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Wormhole protocol integration</li>
                  <li>• Cross-chain message passing</li>
                  <li>• Advanced routing algorithms</li>
                </ul>
              </div>

              <div className="border rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold">Q2 2025: New Chain Support</h3>
                  <Badge variant="outline">Development</Badge>
                </div>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Base network integration</li>
                  <li>• Avalanche support</li>
                  <li>• Cosmos ecosystem exploration</li>
                </ul>
              </div>

              <div className="border rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold">Q3 2025: Advanced Features</h3>
                  <Badge variant="outline">Research</Badge>
                </div>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Cross-chain yield farming</li>
                  <li>• Multi-chain governance</li>
                  <li>• Unified liquidity mining</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </WikiLayout>
  )
}
