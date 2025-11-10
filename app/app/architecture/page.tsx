
import { WikiLayout } from '@/components/wiki-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Code, Layers, Database, Shield, Zap, Globe, Users } from 'lucide-react'

export default function ArchitecturePage() {
  const techStack = [
    {
      layer: "Frontend",
      technologies: "React Native/Expo, TypeScript, Tailwind CSS",
      purpose: "Cross-platform mobile/web UI",
      icon: <Code className="h-5 w-5" />
    },
    {
      layer: "State Management",
      technologies: "Zustand",
      purpose: "Application state management",
      icon: <Database className="h-5 w-5" />
    },
    {
      layer: "Key Management",
      technologies: "Web3Auth (MPC), Social Recovery, EIP-4337 AA",
      purpose: "Secure, seedless wallet access",
      icon: <Shield className="h-5 w-5" />
    },
    {
      layer: "Blockchain Interaction",
      technologies: "Ethers.js, Viem, WalletConnect, Phantom SDK",
      purpose: "Multi-chain asset operations",
      icon: <Globe className="h-5 w-5" />
    },
    {
      layer: "Automation & AI",
      technologies: "n8n, Ollama/Hugging Face API, JS agents",
      purpose: "Automated actions, strategy recommendations",
      icon: <Zap className="h-5 w-5" />
    },
    {
      layer: "Protocol Integration",
      technologies: "DeFiLlama, Zapper, Aggregator SDKs",
      purpose: "APYs, live swaps, bridging",
      icon: <Layers className="h-5 w-5" />
    },
    {
      layer: "DAO/Governance",
      technologies: "Safe{Core}, Snapshot, LayerZero/Axelar",
      purpose: "Group treasuries, voting",
      icon: <Users className="h-5 w-5" />
    }
  ]

  const modules = [
    {
      name: "Secure Wallet & Identity Layer",
      description: "Multi-wallet support with MPC or Social Recovery options",
      features: ["MetaMask, WalletConnect, Ledger support", "Multi-Party Computation", "Account Abstraction Ready (EIP-4337)"],
      status: "Alpha"
    },
    {
      name: "Vault & Note Management",
      description: "Encrypted storage for seed phrases, contracts, strategies",
      features: ["Tagging, search & categorization", "Versioning & snapshots", "End-to-end encryption"],
      status: "Beta"
    },
    {
      name: "DeFi Interactions & Automations",
      description: "Unified DeFi dashboard with protocol adapter layer",
      features: ["Auto-invest strategies", "Task scheduling", "Protocol abstraction layer"],
      status: "Development"
    },
    {
      name: "AI Assistant & Prompting Layer",
      description: "Natural language prompts for DeFi interactions",
      features: ["Code + strategy generator", "Multi-lingual support", "Context-aware recommendations"],
      status: "Research"
    },
    {
      name: "Guild System (User Roles & DAOs)",
      description: "Community governance with shared vaults",
      features: ["Family, Neighborhood, Syndicate types", "Permission layers", "Voting/proposal system"],
      status: "Planning"
    },
    {
      name: "Analytics, Logging & Forecasts",
      description: "Portfolio performance analytics and market predictions",
      features: ["Performance analytics", "Market forecasts", "N8n-triggered reports"],
      status: "Development"
    },
    {
      name: "Dev & Integration Layer",
      description: "Dockerized development environment",
      features: ["Plugin interface", "API gateway", "3rd party integrations"],
      status: "Active"
    },
    {
      name: "Smart Contract Modules",
      description: "Safe deployable contracts for vault management",
      features: ["Vault management", "Staking modules", "Upgradeable & auditable"],
      status: "Development"
    }
  ]

  return (
    <WikiLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Code className="h-8 w-8 text-primary" />
            <div>
              <h1 className="text-4xl font-bold">Technical Architecture</h1>
              <p className="text-lg text-muted-foreground">
                Comprehensive system design and technology stack
              </p>
            </div>
          </div>
        </div>

        {/* Architecture Overview */}
        <Card>
          <CardHeader>
            <CardTitle>System Architecture Overview</CardTitle>
            <CardDescription>
              Modular, scalable, and secure DeFi infrastructure
            </CardDescription>
          </CardHeader>
          <CardContent className="prose prose-slate max-w-none dark:prose-invert">
            <p>
              The Nexus DeFi Vault follows a modular architecture pattern with eight distinct functional modules,
              each designed for plug-and-play functionality. This approach enables rapid development, easy maintenance,
              and flexible deployment across different environments.
            </p>
            <h3>Key Architectural Principles</h3>
            <ul>
              <li><strong>Modularity</strong>: Independent modules with well-defined interfaces</li>
              <li><strong>Scalability</strong>: Horizontal scaling through microservice patterns</li>
              <li><strong>Security</strong>: Multi-layered security with MPC and account abstraction</li>
              <li><strong>Interoperability</strong>: Multi-chain support with unified interfaces</li>
              <li><strong>Extensibility</strong>: Plugin architecture for third-party integrations</li>
            </ul>
          </CardContent>
        </Card>

        {/* Technology Stack */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold">Technology Stack</h2>
          <div className="space-y-4">
            {techStack.map((layer, index) => (
              <Card key={index}>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 text-primary rounded-lg">
                      {layer.icon}
                    </div>
                    <div>
                      <CardTitle className="text-lg">{layer.layer}</CardTitle>
                      <CardDescription>{layer.purpose}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <code className="text-sm bg-muted px-2 py-1 rounded">
                    {layer.technologies}
                  </code>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Core Modules */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold">8 Core Modules</h2>
          <div className="grid gap-6">
            {modules.map((module, index) => (
              <Card key={index}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{module.name}</CardTitle>
                      <CardDescription>{module.description}</CardDescription>
                    </div>
                    <Badge variant={
                      module.status === 'Alpha' ? 'default' :
                      module.status === 'Beta' ? 'secondary' :
                      module.status === 'Development' ? 'outline' :
                      module.status === 'Active' ? 'default' :
                      'secondary'
                    }>
                      {module.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <h4 className="font-semibold text-sm">Key Features:</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      {module.features.map((feature, featureIndex) => (
                        <li key={featureIndex}>• {feature}</li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Data Flow */}
        <Card>
          <CardHeader>
            <CardTitle>Data Flow & Integration</CardTitle>
            <CardDescription>
              How data moves through the system architecture
            </CardDescription>
          </CardHeader>
          <CardContent className="prose prose-slate max-w-none dark:prose-invert">
            <h3>Authentication Flow</h3>
            <ol>
              <li>User initiates login through social provider (Google, Apple, etc.)</li>
              <li>Web3Auth handles MPC key generation and social recovery setup</li>
              <li>ERC-4337 smart account is deployed or accessed</li>
              <li>User gains access to multi-chain wallet functionality</li>
            </ol>

            <h3>Transaction Flow</h3>
            <ol>
              <li>User initiates DeFi action through natural language or UI</li>
              <li>AI Assistant processes intent and suggests optimal strategy</li>
              <li>Protocol Integration Layer routes to appropriate DeFi protocols</li>
              <li>Smart Account handles gasless execution via account abstraction</li>
              <li>Analytics module logs performance and updates forecasts</li>
            </ol>

            <h3>Governance Flow</h3>
            <ol>
              <li>Guild member proposes action or strategy change</li>
              <li>Proposal is recorded in Guild System with appropriate permissions</li>
              <li>Community voting occurs through integrated governance tools</li>
              <li>Approved actions are executed through Smart Contract Modules</li>
              <li>Results are tracked in Analytics and reported to stakeholders</li>
            </ol>
          </CardContent>
        </Card>

        {/* Security Architecture */}
        <Card>
          <CardHeader>
            <CardTitle>Security Architecture</CardTitle>
            <CardDescription>
              Multi-layered security approach
            </CardDescription>
          </CardHeader>
          <CardContent className="prose prose-slate max-w-none dark:prose-invert">
            <h3>Security Layers</h3>
            <div className="not-prose space-y-4">
              <div className="border rounded-lg p-4">
                <h4 className="font-semibold flex items-center gap-2">
                  <Shield className="h-4 w-4 text-primary" />
                  Layer 1: Identity & Authentication
                </h4>
                <p className="text-sm text-muted-foreground">
                  Multi-Party Computation (MPC) for key management, social recovery mechanisms,
                  and secure authentication through Web3Auth integration.
                </p>
              </div>
              <div className="border rounded-lg p-4">
                <h4 className="font-semibold flex items-center gap-2">
                  <Shield className="h-4 w-4 text-primary" />
                  Layer 2: Smart Contract Security
                </h4>
                <p className="text-sm text-muted-foreground">
                  ERC-4337 account abstraction, Safe Core protocol integration,
                  upgradeable and auditable smart contracts.
                </p>
              </div>
              <div className="border rounded-lg p-4">
                <h4 className="font-semibold flex items-center gap-2">
                  <Shield className="h-4 w-4 text-primary" />
                  Layer 3: Data & Privacy
                </h4>
                <p className="text-sm text-muted-foreground">
                  End-to-end encryption for vault storage, IPFS for decentralized data,
                  privacy-preserving inference for AI operations.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Deployment Architecture */}
        <Card>
          <CardHeader>
            <CardTitle>Deployment & DevOps</CardTitle>
            <CardDescription>
              Infrastructure and deployment strategy
            </CardDescription>
          </CardHeader>
          <CardContent className="prose prose-slate max-w-none dark:prose-invert">
            <h3>Development Environment</h3>
            <ul>
              <li><strong>Containerization</strong>: Docker-based development environment</li>
              <li><strong>Automation</strong>: n8n for workflow automation and event handling</li>
              <li><strong>AI Integration</strong>: Ollama/Hugging Face for local AI processing</li>
              <li><strong>Version Control</strong>: Git with GitHub Actions for CI/CD</li>
            </ul>

            <h3>Production Deployment</h3>
            <ul>
              <li><strong>Frontend</strong>: React Native/Expo for cross-platform deployment</li>
              <li><strong>Backend Services</strong>: Microservice architecture with API gateway</li>
              <li><strong>Database</strong>: Decentralized storage with IPFS and Ceramic</li>
              <li><strong>Monitoring</strong>: Comprehensive logging and analytics system</li>
            </ul>

            <pre><code>{`# Example Docker setup
version: '3.8'
services:
  nexus-vault:
    image: nexus-defi-vault:latest
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - WEB3AUTH_CLIENT_ID=\${WEB3AUTH_CLIENT_ID}
    volumes:
      - ./data:/app/data

  n8n:
    image: n8nio/n8n:latest
    ports:
      - "5678:5678"
    volumes:
      - ./n8n:/home/node/.n8n`}</code></pre>
          </CardContent>
        </Card>
      </div>
    </WikiLayout>
  )
}
