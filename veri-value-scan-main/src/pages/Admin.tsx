import { useState, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Upload, Download, QrCode, Trash2, Edit, Eye, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { ProductDataManager, ProductData } from '@/lib/productData';
import { useToast } from '@/hooks/use-toast';
import Papa from 'papaparse';
import { QRCodeSVG } from 'qrcode.react';

const Admin = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [products, setProducts] = useState<ProductData[]>(ProductDataManager.getAllProducts());
  const [selectedProduct, setSelectedProduct] = useState<ProductData | null>(null);
  const [showQR, setShowQR] = useState(false);

  const handleLogin = () => {
    // Simple password check - in real app, use proper authentication
    if (password === 'admin123') {
      setIsAuthenticated(true);
      toast({
        title: "Welcome to Admin Portal",
        description: "You have successfully logged in.",
      });
    } else {
      toast({
        title: "Invalid Password",
        description: "Please enter the correct admin password.",
        variant: "destructive"
      });
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.name.endsWith('.csv')) {
      toast({
        title: "Invalid File Type",
        description: "Please upload a CSV file.",
        variant: "destructive"
      });
      return;
    }

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        try {
          const csvData = results.data as any[];
          const newProducts: ProductData[] = csvData.map((row: any) => ({
            product_id: row.product_id || '',
            name: row.name || '',
            batch_id: row.batch_id || '',
            quality_score: parseFloat(row.quality_score) || 0,
            expiry_date: row.expiry_date || '',
            emissions: parseFloat(row.emissions) || 0,
            video_url: row.video_url || '',
            image_url: row.image_url || '/placeholder.svg'
          }));

          ProductDataManager.addProducts(newProducts);
          setProducts(ProductDataManager.getAllProducts());
          
          toast({
            title: "CSV Uploaded Successfully",
            description: `Added ${newProducts.length} products to the database.`,
          });
        } catch (error) {
          toast({
            title: "Error Processing CSV",
            description: "Please check your CSV format and try again.",
            variant: "destructive"
          });
        }
      },
      error: (error) => {
        toast({
          title: "Error Reading File",
          description: error.message,
          variant: "destructive"
        });
      }
    });

    // Reset file input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const downloadSampleCSV = () => {
    const sampleData = [
      {
        product_id: 'P001',
        name: 'Organic Apple Juice',
        batch_id: 'BATCH01',
        quality_score: 87,
        expiry_date: '2025-08-12',
        emissions: 5.6,
        video_url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        image_url: '/placeholder.svg'
      }
    ];

    const csv = Papa.unparse(sampleData);
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sample_products.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const generateQRCode = (product: ProductData) => {
    setSelectedProduct(product);
    setShowQR(true);
  };

  const downloadQRCode = (product: ProductData) => {
    const svg = document.getElementById(`qr-${product.product_id}`) as unknown as SVGElement;
    if (svg) {
      const svgData = new XMLSerializer().serializeToString(svg);
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const img = new Image();
      
      canvas.width = 200;
      canvas.height = 200;
      
      img.onload = () => {
        if (ctx) {
          ctx.drawImage(img, 0, 0);
          const url = canvas.toDataURL('image/png');
          const a = document.createElement('a');
          a.href = url;
          a.download = `QR_${product.product_id}.png`;
          a.click();
        }
      };
      
      img.src = 'data:image/svg+xml;base64,' + btoa(svgData);
    }
  };

  const deleteProduct = (productId: string) => {
    ProductDataManager.deleteProduct(productId);
    setProducts(ProductDataManager.getAllProducts());
    toast({
      title: "Product Deleted",
      description: "Product has been removed from the database.",
    });
  };

  const getQualityBadge = (score: number) => {
    if (score >= 90) return <Badge className="bg-success text-success-foreground">Excellent</Badge>;
    if (score >= 80) return <Badge className="bg-primary text-primary-foreground">Good</Badge>;
    if (score >= 70) return <Badge variant="secondary">Fair</Badge>;
    return <Badge variant="destructive">Poor</Badge>;
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="w-full max-w-md shadow-walmart">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold text-primary">VeriValue Admin</CardTitle>
            <p className="text-muted-foreground">Enter admin password to continue</p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
                placeholder="Enter admin password"
              />
            </div>
            <Button onClick={handleLogin} className="w-full">
              Login
            </Button>
            <div className="text-center">
              <Link to="/">
                <Button variant="outline" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Scanner
                </Button>
              </Link>
            </div>
            <div className="text-xs text-muted-foreground text-center">
              Demo password: admin123
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">VeriValue Admin Portal</h1>
            <p className="text-muted-foreground">Manage product data and generate QR codes</p>
          </div>
          <div className="flex gap-2">
            <Link to="/">
              <Button variant="outline">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Scanner
              </Button>
            </Link>
            <Button variant="outline" onClick={() => setIsAuthenticated(false)}>
              Logout
            </Button>
          </div>
        </div>

        {/* File Upload Section */}
        <Card className="shadow-card mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Upload className="h-5 w-5 text-primary" />
              Upload Product Data
            </CardTitle>
            <p className="text-sm text-muted-foreground">
              Upload a CSV file to add or update product information
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-4">
              <div className="flex-1">
                <Label htmlFor="csvFile">CSV File</Label>
                <Input
                  id="csvFile"
                  type="file"
                  accept=".csv"
                  ref={fileInputRef}
                  onChange={handleFileUpload}
                />
              </div>
              <div className="flex items-end">
                <Button variant="outline" onClick={downloadSampleCSV}>
                  <Download className="h-4 w-4 mr-2" />
                  Sample CSV
                </Button>
              </div>
            </div>
            <p className="text-xs text-muted-foreground">
              Required columns: product_id, name, batch_id, quality_score, expiry_date, emissions
            </p>
          </CardContent>
        </Card>

        {/* Products Table */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Product Database ({products.length} products)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Product ID</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Batch</TableHead>
                    <TableHead>Quality</TableHead>
                    <TableHead>Expiry Date</TableHead>
                    <TableHead>Emissions</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {products.map((product) => (
                    <TableRow key={product.product_id}>
                      <TableCell className="font-mono">{product.product_id}</TableCell>
                      <TableCell className="font-medium">{product.name}</TableCell>
                      <TableCell>{product.batch_id}</TableCell>
                      <TableCell>{getQualityBadge(product.quality_score)}</TableCell>
                      <TableCell>{new Date(product.expiry_date).toLocaleDateString()}</TableCell>
                      <TableCell>{product.emissions} kg</TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => navigate(`/product/${product.product_id}`)}
                          >
                            <Eye className="h-3 w-3" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => generateQRCode(product)}
                          >
                            <QrCode className="h-3 w-3" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => deleteProduct(product.product_id)}
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* QR Code Modal */}
        {showQR && selectedProduct && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <Card className="w-full max-w-md shadow-walmart">
              <CardHeader>
                <CardTitle>QR Code for {selectedProduct.name}</CardTitle>
              </CardHeader>
              <CardContent className="text-center space-y-4">
                <QRCodeSVG
                  id={`qr-${selectedProduct.product_id}`}
                  value={`${window.location.origin}/product/${selectedProduct.product_id}`}
                  size={200}
                  level="H"
                  includeMargin
                />
                <p className="text-sm text-muted-foreground">
                  Scan to view product: {selectedProduct.product_id}
                </p>
                <div className="flex gap-2">
                  <Button onClick={() => downloadQRCode(selectedProduct)} className="flex-1">
                    <Download className="h-4 w-4 mr-2" />
                    Download
                  </Button>
                  <Button variant="outline" onClick={() => setShowQR(false)} className="flex-1">
                    Close
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;