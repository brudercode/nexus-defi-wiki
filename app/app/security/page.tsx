
import { WikiLayout } from '@/components/wiki-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Shield, Lock, Key, Users, AlertTriangle, CheckCircle, Info } from 'lucide-react'

export default function SecurityPage() {
  const securityLayers = [
    {
      layer: "Identity & Authentication",
      icon: <Key className="h-6 w-6" />,
      description: "Multi-Party Computation and social recovery mechanisms",
      features: [
        "Multi-Party Computation (MPC) for key sharding",
        "Social recovery through trusted contacts",
        "Hardware wallet integration support",
        "Biometric authentication where available"
      ],
      status: "Alpha"
    },
    {
      layer: "Smart Contract Security",
      icon: <Lock className="h-6 w-6" />,
      description: "ERC-4337 account abstraction and audited contracts",
      features: [
        "Audited smart contracts with formal verification",
        "Upgradeable architecture with timelock controls",
        "Emergency pause functionality",
        "Role-based access control (RBAC)"
      ],
      status: "Development"
    },
    {
      layer: "Data & Privacy",
      icon: <Shield className="h-6 w-6" />,
      description: "End-to-end encryption and privacy-preserving systems",
      features: [
        "End-to-end encryption for vault storage",
        "IPFS for decentralized data storage",
        "Zero-knowledge proofs for privacy",
        "Privacy-preserving AI inference"
      ],
      status: "Research"
    },
    {
      layer: "Network & Infrastructure",
      icon: <Users className="h-6 w-6" />,
      description: "Secure network communication and infrastructure",
      features: [
        "TLS 1.3 for all communications",
        "Rate limiting and DDoS protection",
        "Secure multi-party computation protocols",
        "Distributed key generation (DKG)"
      ],
      status: "Active"
    }
  ]

  const threatModel = [
    {
      threat: "Private Key Compromise",
      mitigation: "MPC eliminates single points of failure",
      risk: "High",
      status: "Mitigated"
    },
    {
      threat: "Social Engineering",
      mitigation: "Multi-party approval for sensitive operations",
      risk: "Medium",
      status: "Mitigated"
    },
    {
      threat: "Smart Contract Vulnerabilities",
      mitigation: "Formal verification and security audits",
      risk: "High",
      status: "In Progress"
    },
    {
      threat: "Frontend Attacks",
      mitigation: "Content Security Policy and integrity checks",
      risk: "Medium",
      status: "Implemented"
    },
    {
      threat: "Phishing Attacks",
      mitigation: "Hardware wallet integration and domain verification",
      risk: "Medium",
      status: "Planned"
    }
  ]

  return (
    <WikiLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Shield className="h-8 w-8 text-primary" />
            <div>
              <h1 className="text-4xl font-bold">Security Specifications</h1>
              <p className="text-lg text-muted-foreground">
                Comprehensive security architecture and threat mitigation
              </p>
            </div>
          </div>
        </div>

        {/* Security Overview */}
        <Card>
          <CardHeader>
            <CardTitle>Security Philosophy</CardTitle>
            <CardDescription>
              Our approach to building secure, decentralized financial infrastructure
            </CardDescription>
          </CardHeader>
          <CardContent className="prose prose-slate max-w-none dark:prose-invert">
            <p>
              Nexus DeFi Vault employs a defense-in-depth security strategy, combining multiple layers
              of protection to ensure user assets and data remain secure. Our security model is built
              on the principles of <strong>zero-trust architecture</strong>, <strong>cryptographic security</strong>,
              and <strong>decentralized risk distribution</strong>.
            </p>
            <div className="not-prose mt-6">
              <Alert>
                <Shield className="h-4 w-4" />
                <AlertDescription>
                  <strong>Security First:</strong> Every component is designed with security as the primary consideration,
                  from the initial architecture through deployment and ongoing operations.
                </AlertDescription>
              </Alert>
            </div>
          </CardContent>
        </Card>

        {/* Multi-Party Computation */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Key className="h-5 w-5" />
              Multi-Party Computation (MPC)
            </CardTitle>
            <CardDescription>
              Eliminating seed phrases through distributed key management
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="prose prose-slate max-w-none dark:prose-invert">
              <p>
                Our MPC implementation distributes private key shares across multiple parties,
                eliminating the single point of failure inherent in traditional seed phrase systems.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">How MPC Works</h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-primary/10 text-primary rounded-full flex items-center justify-center text-sm font-bold">1</div>
                    <div>
                      <p className="font-medium">Key Generation</p>
                      <p className="text-sm text-muted-foreground">Distributed key generation creates shares without revealing the full key</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-primary/10 text-primary rounded-full flex items-center justify-center text-sm font-bold">2</div>
                    <div>
                      <p className="font-medium">Share Distribution</p>
                      <p className="text-sm text-muted-foreground">Key shares are distributed across user devices and recovery contacts</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-primary/10 text-primary rounded-full flex items-center justify-center text-sm font-bold">3</div>
                    <div>
                      <p className="font-medium">Threshold Signing</p>
                      <p className="text-sm text-muted-foreground">Transactions require threshold of shares to sign (e.g., 2-of-3)</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Benefits</h3>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>No single point of failure</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Eliminates seed phrase risks</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Social recovery mechanisms</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Mathematically provable security</span>
                  </li>
                </ul>
              </div>
            </div>

            <Alert>
              <Info className="h-4 w-4" />
              <AlertDescription>
                <strong>Technical Implementation:</strong> We use threshold ECDSA with Shamir's Secret Sharing,
                implemented through the Web3Auth MPC infrastructure with additional custom security layers.
              </AlertDescription>
            </Alert>
          </CardContent>
        </Card>

        {/* Security Layers */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold">Security Architecture Layers</h2>
          <div className="space-y-6">
            {securityLayers.map((layer, index) => (
              <Card key={index} className="border-l-4 border-l-primary">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-primary/10 text-primary rounded-lg">
                        {layer.icon}
                      </div>
                      <div>
                        <CardTitle className="text-lg">{layer.layer}</CardTitle>
                        <CardDescription>{layer.description}</CardDescription>
                      </div>
                    </div>
                    <Badge variant={
                      layer.status === 'Alpha' ? 'default' :
                      layer.status === 'Development' ? 'outline' :
                      layer.status === 'Research' ? 'secondary' :
                      'default'
                    }>
                      {layer.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-4">
                    {layer.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center gap-2 text-sm">
                        <CheckCircle className="h-3 w-3 text-green-500" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Threat Model */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5" />
              Threat Model & Mitigations
            </CardTitle>
            <CardDescription>
              Comprehensive analysis of potential threats and our response strategies
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr>
                    <th className="text-left">Threat Vector</th>
                    <th className="text-left">Mitigation Strategy</th>
                    <th className="text-left">Risk Level</th>
                    <th className="text-left">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {threatModel.map((item, index) => (
                    <tr key={index}>
                      <td className="font-medium">{item.threat}</td>
                      <td className="text-sm">{item.mitigation}</td>
                      <td>
                        <Badge variant={
                          item.risk === 'High' ? 'destructive' :
                          item.risk === 'Medium' ? 'secondary' :
                          'outline'
                        }>
                          {item.risk}
                        </Badge>
                      </td>
                      <td>
                        <Badge variant={
                          item.status === 'Mitigated' ? 'default' :
                          item.status === 'Implemented' ? 'default' :
                          item.status === 'In Progress' ? 'secondary' :
                          'outline'
                        }>
                          {item.status}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Smart Contract Security */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lock className="h-5 w-5" />
              Smart Contract Security
            </CardTitle>
            <CardDescription>
              Secure smart contract architecture and audit procedures
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Security Measures</h3>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Formal verification of critical functions</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Multi-signature timelock for upgrades</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Emergency pause mechanisms</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Comprehensive test coverage (&gt;95%)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Gas optimization and DoS protection</span>
                  </li>
                </ul>
              </div>
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Audit Process</h3>
                <div className="space-y-3">
                  <div className="border rounded-lg p-3">
                    <h4 className="font-medium">Phase 1: Internal Review</h4>
                    <p className="text-sm text-muted-foreground">Code review, automated testing, static analysis</p>
                  </div>
                  <div className="border rounded-lg p-3">
                    <h4 className="font-medium">Phase 2: External Audit</h4>
                    <p className="text-sm text-muted-foreground">Third-party security firms conduct thorough audits</p>
                  </div>
                  <div className="border rounded-lg p-3">
                    <h4 className="font-medium">Phase 3: Bug Bounty</h4>
                    <p className="text-sm text-muted-foreground">Public bug bounty program for ongoing security</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-3">Contract Architecture</h3>
              <pre className="bg-muted p-4 rounded-lg text-sm overflow-x-auto">
                <code>{`// Example contract structure
contract NexusVault is Initializable, UUPSUpgradeable, AccessControlUpgradeable {
    bytes32 public constant VAULT_MANAGER_ROLE = keccak256("VAULT_MANAGER_ROLE");
    bytes32 public constant GUARDIAN_ROLE = keccak256("GUARDIAN_ROLE");

    modifier onlyVaultManager() {
        require(hasRole(VAULT_MANAGER_ROLE, msg.sender), "Access denied");
        _;
    }

    modifier whenNotPaused() {
        require(!paused(), "Contract is paused");
        _;
    }

    // Emergency pause function
    function emergencyPause() external onlyRole(GUARDIAN_ROLE) {
        _pause();
    }
}`}</code>
              </pre>
            </div>
          </CardContent>
        </Card>

        {/* Security Best Practices */}
        <Card>
          <CardHeader>
            <CardTitle>Security Best Practices for Users</CardTitle>
            <CardDescription>
              Guidelines for maintaining security while using Nexus DeFi Vault
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-green-600">✅ DO</h3>
                <ul className="space-y-2 text-sm">
                  <li>• Use strong, unique passwords for social recovery accounts</li>
                  <li>• Enable two-factor authentication on all linked accounts</li>
                  <li>• Regularly update your recovery contacts</li>
                  <li>• Use hardware wallets when available</li>
                  <li>• Monitor your vault activity regularly</li>
                  <li>• Keep your devices updated and secure</li>
                </ul>
              </div>
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-red-600">❌ DON'T</h3>
                <ul className="space-y-2 text-sm">
                  <li>• Share recovery phrases or backup codes</li>
                  <li>• Use public Wi-Fi for financial transactions</li>
                  <li>• Click suspicious links or download unknown apps</li>
                  <li>• Approve transactions without careful review</li>
                  <li>• Store sensitive information in unencrypted form</li>
                  <li>• Ignore security warnings or alerts</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Incident Response */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5" />
              Incident Response Plan
            </CardTitle>
            <CardDescription>
              Our approach to handling security incidents and emergencies
            </CardDescription>
          </CardHeader>
          <CardContent className="prose prose-slate max-w-none dark:prose-invert">
            <h3>Response Procedures</h3>
            <ol>
              <li><strong>Detection</strong>: Automated monitoring systems alert the security team</li>
              <li><strong>Assessment</strong>: Rapid evaluation of threat scope and impact</li>
              <li><strong>Containment</strong>: Immediate measures to limit damage (emergency pause if needed)</li>
              <li><strong>Investigation</strong>: Forensic analysis to understand the incident</li>
              <li><strong>Recovery</strong>: Safe restoration of normal operations</li>
              <li><strong>Communication</strong>: Transparent updates to the community</li>
            </ol>

            <h3>Emergency Contacts</h3>
            <ul>
              <li><strong>Security Team:</strong> security@nexusvault.org</li>
              <li><strong>Bug Bounty:</strong> bugs@nexusvault.org</li>
              <li><strong>Emergency Hotline:</strong> +1-XXX-XXX-XXXX (24/7)</li>
            </ul>

            <div className="not-prose">
              <Alert>
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>
                  <strong>Report Security Issues:</strong> If you discover a security vulnerability,
                  please report it responsibly through our bug bounty program or direct contact.
                  Do not disclose publicly until we've had time to address the issue.
                </AlertDescription>
              </Alert>
            </div>
          </CardContent>
        </Card>
      </div>
    </WikiLayout>
  )
}
