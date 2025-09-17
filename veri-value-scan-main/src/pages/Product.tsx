import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Leaf, Clock, Factory, Award, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import ProductChart from '@/components/ProductChart';
import { ProductDataManager } from '@/lib/productData';
import { useToast } from '@/hooks/use-toast';
import { useEffect } from 'react';

const Product = () => {
  const { productId } = useParams<{ productId: string }>();
  const { toast } = useToast();

  const product = productId ? ProductDataManager.getProductById(productId) : null;
  const batchProducts = product ? ProductDataManager.getProductsByBatch(product.batch_id) : [];

  useEffect(() => {
    if (!product) {
      toast({
        title: "Product Not Found",
        description: "The requested product could not be found in our database.",
        variant: "destructive"
      });
    }
  }, [product, toast]);

  if (!product) {
    return (
      <div className="min-h-screen bg-background p-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-4 mb-6">
            <Link to="/">
              <Button variant="outline" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Scanner
              </Button>
            </Link>
          </div>
          <Card className="shadow-card">
            <CardContent className="flex flex-col items-center justify-center py-16">
              <AlertTriangle className="h-16 w-16 text-muted-foreground mb-4" />
              <h1 className="text-2xl font-bold text-foreground mb-2">Product Not Found</h1>
              <p className="text-muted-foreground text-center mb-6">
                The product with ID "{productId}" could not be found in our database.
              </p>
              <Link to="/">
                <Button>Return to Scanner</Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  const getDaysUntilExpiry = (expiryDate: string) => {
    const days = Math.ceil((new Date(expiryDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24));
    return days;
  };

  const getQualityBadge = (score: number) => {
    if (score >= 90) return <Badge className="bg-success text-success-foreground">Excellent</Badge>;
    if (score >= 80) return <Badge className="bg-primary text-primary-foreground">Good</Badge>;
    if (score >= 70) return <Badge variant="secondary">Fair</Badge>;
    return <Badge variant="destructive">Poor</Badge>;
  };

  const getExpiryBadge = (days: number) => {
    if (days > 30) return <Badge className="bg-success text-success-foreground">Fresh</Badge>;
    if (days > 7) return <Badge className="bg-warning text-warning-foreground">Use Soon</Badge>;
    return <Badge variant="destructive">Expiring Soon</Badge>;
  };

  const getEmissionsBadge = (emissions: number) => {
    if (emissions <= 3) return <Badge className="bg-success text-success-foreground">Low Impact</Badge>;
    if (emissions <= 6) return <Badge className="bg-warning text-warning-foreground">Moderate</Badge>;
    return <Badge variant="destructive">High Impact</Badge>;
  };

  const daysUntilExpiry = getDaysUntilExpiry(product.expiry_date);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-primary text-primary-foreground py-8">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center gap-4 mb-6">
            <Link to="/">
              <Button variant="secondary" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Scanner
              </Button>
            </Link>
            <Link to="/admin">
              <Button variant="outline" size="sm" className="border-white/20 text-white hover:bg-white/10">
                Admin Portal
              </Button>
            </Link>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h1 className="text-4xl font-bold mb-4">{product.name}</h1>
              <div className="flex flex-wrap gap-2 mb-4">
                {getQualityBadge(product.quality_score)}
                {getExpiryBadge(daysUntilExpiry)}
                {getEmissionsBadge(product.emissions)}
              </div>
              <p className="text-lg opacity-90">
                Product ID: {product.product_id} | Batch: {product.batch_id}
              </p>
            </div>
            
            <div className="flex justify-center">
              <img 
                src={product.image_url || "/placeholder.svg"} 
                alt={product.name}
                className="max-w-48 h-48 object-cover rounded-lg shadow-card"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="shadow-card">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-primary" />
                <CardTitle className="text-sm">Quality Score</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{product.quality_score}/100</div>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-warning" />
                <CardTitle className="text-sm">Expiry</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-lg font-semibold text-foreground">
                {new Date(product.expiry_date).toLocaleDateString()}
              </div>
              <p className="text-sm text-muted-foreground">{daysUntilExpiry} days left</p>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Factory className="h-5 w-5 text-destructive" />
                <CardTitle className="text-sm">CO₂ Emissions</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-lg font-semibold text-foreground">{product.emissions} kg</div>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Leaf className="h-5 w-5 text-success" />
                <CardTitle className="text-sm">Batch Size</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-lg font-semibold text-foreground">{batchProducts.length} products</div>
            </CardContent>
          </Card>
        </div>

        {/* Video Embed Section */}
        {product.video_url && (
          <Card className="shadow-card mb-8">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-foreground">Sustainability Story</CardTitle>
              <p className="text-sm text-muted-foreground">Learn about this product's journey</p>
            </CardHeader>
            <CardContent>
              <div id="video-embed" className="w-full">
                <iframe
                  src={product.video_url}
                  className="w-full h-64 md:h-96 rounded-lg"
                  frameBorder="0"
                  allowFullScreen
                  title={`${product.name} sustainability video`}
                />
              </div>
            </CardContent>
          </Card>
        )}

        {/* Charts */}
        <ProductChart currentProduct={product} batchProducts={batchProducts} />
      </div>
    </div>
  );
};

export default Product;