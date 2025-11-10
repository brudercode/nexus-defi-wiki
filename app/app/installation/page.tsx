
import { WikiLayout } from '@/components/wiki-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Settings, Download, Code, Play, CheckCircle, AlertTriangle, Info } from 'lucide-react'

export default function InstallationPage() {
  const prerequisites = [
    { name: "Node.js", version: "18.x or higher", required: true },
    { name: "Docker", version: "Latest stable", required: true },
    { name: "Git", version: "Latest", required: true },
    { name: "Yarn", version: "1.22+", required: false }
  ]

  const environmentVariables = [
    { name: "WEB3AUTH_CLIENT_ID", description: "Web3Auth application client ID", required: true },
    { name: "NEXT_PUBLIC_NETWORK", description: "Target blockchain network (mainnet, testnet)", required: true },
    { name: "DATABASE_URL", description: "PostgreSQL database connection string", required: true },
    { name: "NEXTAUTH_SECRET", description: "NextAuth.js secret key", required: true },
    { name: "HUGGING_FACE_API_KEY", description: "API key for AI model access", required: false },
    { name: "DEFILAMA_API_KEY", description: "DeFiLlama API access key", required: false }
  ]

  return (
    <WikiLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Settings className="h-8 w-8 text-primary" />
            <div>
              <h1 className="text-4xl font-bold">Installation & Setup</h1>
              <p className="text-lg text-muted-foreground">
                Complete guide to setting up your Nexus DeFi Vault development environment
              </p>
            </div>
          </div>
        </div>

        {/* Quick Start Alert */}
        <Alert>
          <Info className="h-4 w-4" />
          <AlertDescription>
            <strong>Quick Start:</strong> For a rapid deployment, use our Docker Compose setup.
            For development, follow the full installation guide below.
          </AlertDescription>
        </Alert>

        {/* Prerequisites */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5" />
              Prerequisites
            </CardTitle>
            <CardDescription>
              Required software and tools before installation
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {prerequisites.map((prereq, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <h4 className="font-medium">{prereq.name}</h4>
                    <p className="text-sm text-muted-foreground">{prereq.version}</p>
                  </div>
                  <Badge variant={prereq.required ? "default" : "secondary"}>
                    {prereq.required ? "Required" : "Optional"}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Start with Docker */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Play className="h-5 w-5" />
              Quick Start (Docker)
            </CardTitle>
            <CardDescription>
              Get up and running in minutes with Docker Compose
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-4">
              <div>
                <h4 className="font-medium mb-2">1. Clone the Repository</h4>
                <pre className="bg-muted p-3 rounded-lg text-sm overflow-x-auto">
                  <code>{`git clone https://github.com/nexus-defi-vault/nexus-defi-vault.git
cd nexus-defi-vault`}</code>
                </pre>
              </div>

              <div>
                <h4 className="font-medium mb-2">2. Configure Environment</h4>
                <pre className="bg-muted p-3 rounded-lg text-sm overflow-x-auto">
                  <code>{`cp .env.example .env.local
# Edit .env.local with your configuration`}</code>
                </pre>
              </div>

              <div>
                <h4 className="font-medium mb-2">3. Start with Docker Compose</h4>
                <pre className="bg-muted p-3 rounded-lg text-sm overflow-x-auto">
                  <code>{`docker-compose up -d
# Wait for services to initialize (~2-3 minutes)
docker-compose logs -f nexus-vault`}</code>
                </pre>
              </div>

              <Alert>
                <CheckCircle className="h-4 w-4" />
                <AlertDescription>
                  Once running, access the application at <code>http://localhost:3000</code>
                  and the n8n automation interface at <code>http://localhost:5678</code>
                </AlertDescription>
              </Alert>
            </div>
          </CardContent>
        </Card>

        {/* Development Setup */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Code className="h-5 w-5" />
              Development Setup
            </CardTitle>
            <CardDescription>
              Full development environment setup for contributors
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div>
                <h4 className="font-medium mb-2">1. Clone and Install Dependencies</h4>
                <pre className="bg-muted p-3 rounded-lg text-sm overflow-x-auto">
                  <code>{`git clone https://github.com/nexus-defi-vault/nexus-defi-vault.git
cd nexus-defi-vault

# Install dependencies
yarn install

# Setup development database
yarn db:setup`}</code>
                </pre>
              </div>

              <div>
                <h4 className="font-medium mb-2">2. Configure Development Environment</h4>
                <pre className="bg-muted p-3 rounded-lg text-sm overflow-x-auto">
                  <code>{`# Copy environment template
cp .env.example .env.local

# Generate required secrets
yarn generate:secrets

# Initialize Prisma database
yarn prisma:migrate
yarn prisma:seed`}</code>
                </pre>
              </div>

              <div>
                <h4 className="font-medium mb-2">3. Start Development Servers</h4>
                <pre className="bg-muted p-3 rounded-lg text-sm overflow-x-auto">
                  <code>{`# Start all development services
yarn dev

# Or start individual services
yarn dev:app          # Main application (port 3000)
yarn dev:n8n          # Automation server (port 5678)
yarn dev:ai           # AI services (port 8000)`}</code>
                </pre>
              </div>

              <div>
                <h4 className="font-medium mb-2">4. Run Tests</h4>
                <pre className="bg-muted p-3 rounded-lg text-sm overflow-x-auto">
                  <code>{`# Run all tests
yarn test

# Run specific test suites
yarn test:unit        # Unit tests
yarn test:integration # Integration tests
yarn test:e2e         # End-to-end tests`}</code>
                </pre>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Environment Variables */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5" />
              Environment Configuration
            </CardTitle>
            <CardDescription>
              Required and optional environment variables
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <Alert>
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>
                  Never commit actual API keys or secrets to version control. Use .env.local for sensitive data.
                </AlertDescription>
              </Alert>

              <div className="space-y-3">
                {environmentVariables.map((env, index) => (
                  <div key={index} className="border rounded-lg p-4">
                    <div className="flex items-start justify-between mb-2">
                      <code className="text-sm font-medium bg-muted px-2 py-1 rounded">
                        {env.name}
                      </code>
                      <Badge variant={env.required ? "default" : "secondary"}>
                        {env.required ? "Required" : "Optional"}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{env.description}</p>
                  </div>
                ))}
              </div>

              <div>
                <h4 className="font-medium mb-2">Example .env.local Configuration</h4>
                <pre className="bg-muted p-3 rounded-lg text-sm overflow-x-auto">
                  <code>{`# Web3 Authentication
WEB3AUTH_CLIENT_ID="your_web3auth_client_id_here"
NEXT_PUBLIC_NETWORK="polygon-mumbai"

# Database
DATABASE_URL="postgresql://user:password@localhost:5432/nexus_vault"

# Authentication
NEXTAUTH_SECRET="your_random_secret_key_here"
NEXTAUTH_URL="http://localhost:3000"

# AI Services (Optional)
HUGGING_FACE_API_KEY="your_hf_api_key_here"
OPENAI_API_KEY="your_openai_key_here"

# DeFi APIs (Optional)
DEFILAMA_API_KEY="your_defilama_key_here"
ZAPPER_API_KEY="your_zapper_key_here"`}</code>
                </pre>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Verification */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5" />
              Installation Verification
            </CardTitle>
            <CardDescription>
              Verify your installation is working correctly
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h4 className="font-medium">Health Checks</h4>
                <pre className="bg-muted p-3 rounded-lg text-sm overflow-x-auto">
                  <code>{`# Check application health
curl http://localhost:3000/api/health

# Check database connection
yarn db:status

# Check AI services
curl http://localhost:8000/health`}</code>
                </pre>
              </div>
              <div className="space-y-3">
                <h4 className="font-medium">Service Ports</h4>
                <ul className="text-sm space-y-1">
                  <li>• <strong>Main App:</strong> http://localhost:3000</li>
                  <li>• <strong>n8n Automation:</strong> http://localhost:5678</li>
                  <li>• <strong>AI Services:</strong> http://localhost:8000</li>
                  <li>• <strong>Database:</strong> localhost:5432</li>
                </ul>
              </div>
            </div>

            <Alert>
              <CheckCircle className="h-4 w-4" />
              <AlertDescription>
                <strong>Success!</strong> If all health checks pass, your Nexus DeFi Vault installation is ready.
                Check out the <a href="/quickstart" className="underline">Quick Start Guide</a> for next steps.
              </AlertDescription>
            </Alert>
          </CardContent>
        </Card>

        {/* Troubleshooting */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5" />
              Common Issues & Troubleshooting
            </CardTitle>
            <CardDescription>
              Solutions for common installation problems
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-4">
              <div className="border rounded-lg p-4">
                <h4 className="font-medium mb-2">Port Already in Use</h4>
                <p className="text-sm text-muted-foreground mb-2">
                  If you get "port already in use" errors:
                </p>
                <pre className="bg-muted p-2 rounded text-xs">
                  <code>{`# Find process using port 3000
lsof -i :3000

# Kill the process (replace PID)
kill -9 <PID>

# Or use different ports
PORT=3001 yarn dev`}</code>
                </pre>
              </div>

              <div className="border rounded-lg p-4">
                <h4 className="font-medium mb-2">Database Connection Issues</h4>
                <p className="text-sm text-muted-foreground mb-2">
                  If database connection fails:
                </p>
                <pre className="bg-muted p-2 rounded text-xs">
                  <code>{`# Reset database
yarn db:reset

# Check PostgreSQL status
brew services list | grep postgresql
systemctl status postgresql  # Linux`}</code>
                </pre>
              </div>

              <div className="border rounded-lg p-4">
                <h4 className="font-medium mb-2">Docker Issues</h4>
                <p className="text-sm text-muted-foreground mb-2">
                  Common Docker problems:
                </p>
                <pre className="bg-muted p-2 rounded text-xs">
                  <code>{`# Clean Docker cache
docker system prune -a

# Rebuild containers
docker-compose down
docker-compose build --no-cache
docker-compose up -d`}</code>
                </pre>
              </div>
            </div>

            <Alert>
              <Info className="h-4 w-4" />
              <AlertDescription>
                Still having issues? Check our <a href="/contributing#support" className="underline">Support Guide</a> or
                create an issue on <a href="https://github.com/nexus-defi-vault/nexus-defi-vault/issues" className="underline">GitHub</a>.
              </AlertDescription>
            </Alert>
          </CardContent>
        </Card>
      </div>
    </WikiLayout>
  )
}
