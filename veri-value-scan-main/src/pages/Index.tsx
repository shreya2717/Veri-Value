import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Camera, Scan, Shield, Leaf, TrendingUp, Settings, QrCode } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import QRScanner from '@/components/QRScanner';

const Index = () => {
  const [showScanner, setShowScanner] = useState(false);

  const features = [
    {
      icon: <Shield className="h-8 w-8 text-primary" />,
      title: "Quality Verification",
      description: "Real-time product quality assessment and batch tracking"
    },
    {
      icon: <Leaf className="h-8 w-8 text-success" />,
      title: "Sustainability Metrics",
      description: "Track environmental impact and carbon footprint"
    },
    {
      icon: <TrendingUp className="h-8 w-8 text-warning" />,
      title: "Batch Comparison",
      description: "Compare products within the same production batch"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="bg-gradient-primary text-primary-foreground">
        <div className="max-w-6xl mx-auto px-4 py-16">
          <div className="text-center space-y-8">
            {/* Logo and Title */}
            <div className="space-y-4">
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
                VeriValue
              </h1>
              <p className="text-xl md:text-2xl font-medium opacity-90">
                Scan Smart. Shop Sustainable.
              </p>
            </div>

            {/* Scanner Section */}
            <div className="max-w-md mx-auto">
              {!showScanner ? (
                <Card className="bg-white/10 backdrop-blur border-white/20 shadow-walmart">
                  <CardContent className="p-8 text-center space-y-6">
                    <div className="w-16 h-16 mx-auto bg-white/20 rounded-full flex items-center justify-center">
                      <QrCode className="h-8 w-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-2">Ready to Scan?</h3>
                      <p className="text-sm opacity-80 mb-6">
                        Point your camera at any VeriValue QR code to get instant product insights
                      </p>
                    </div>
                    <Button 
                      onClick={() => setShowScanner(true)} 
                      size="lg"
                      className="w-full bg-white text-primary hover:bg-white/90"
                    >
                      <Camera className="h-5 w-5 mr-2" />
                      Start Scanning
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                <div className="space-y-4">
                  <QRScanner onClose={() => setShowScanner(false)} />
                  <Button 
                    variant="outline" 
                    onClick={() => setShowScanner(false)}
                    className="w-full border-white/20 text-white hover:bg-white/10"
                  >
                    Close Scanner
                  </Button>
                </div>
              )}
            </div>

            {/* Quick Actions */}
            <div className="flex justify-center gap-4 mt-8">
              <Link to="/admin">
                <Button variant="outline" className="border-white/20 text-white hover:bg-white/10">
                  <Settings className="h-4 w-4 mr-2" />
                  Admin Portal
                </Button>
              </Link>
              <Link to="/product/P001">
                <Button variant="outline" className="border-white/20 text-white hover:bg-white/10">
                  <Scan className="h-4 w-4 mr-2" />
                  Demo Product
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Why Choose VeriValue?
            </h2>
            <p className="text-lg text-muted-foreground">
              Empowering consumers with transparent product information
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="shadow-card hover:shadow-walmart transition-shadow">
                <CardHeader className="text-center">
                  <div className="w-16 h-16 mx-auto bg-muted rounded-full flex items-center justify-center mb-4">
                    {feature.icon}
                  </div>
                  <CardTitle className="text-xl font-semibold text-foreground">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-center">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* How It Works */}
      <div className="bg-muted py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-foreground mb-12">
            How It Works
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="space-y-4">
              <div className="w-12 h-12 mx-auto bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xl font-bold">
                1
              </div>
              <h3 className="text-lg font-semibold text-foreground">Scan QR Code</h3>
              <p className="text-muted-foreground">
                Use your device camera to scan the VeriValue QR code on any product
              </p>
            </div>
            
            <div className="space-y-4">
              <div className="w-12 h-12 mx-auto bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xl font-bold">
                2
              </div>
              <h3 className="text-lg font-semibold text-foreground">View Insights</h3>
              <p className="text-muted-foreground">
                Get instant access to quality scores, sustainability metrics, and batch data
              </p>
            </div>
            
            <div className="space-y-4">
              <div className="w-12 h-12 mx-auto bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xl font-bold">
                3
              </div>
              <h3 className="text-lg font-semibold text-foreground">Make Informed Choices</h3>
              <p className="text-muted-foreground">
                Compare products and make sustainable purchasing decisions
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-8 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h3 className="text-2xl font-bold mb-2">VeriValue</h3>
          <p className="opacity-80 mb-4">
            Powered by Walmart • Built for Sustainability
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/admin">
              <Button variant="outline" size="sm" className="border-white/20 text-white hover:bg-white/10">
                Admin Access
              </Button>
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
