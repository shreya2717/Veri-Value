import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface ProductData {
  product_id: string;
  name: string;
  batch_id: string;
  quality_score: number;
  emissions: number;
  expiry_date: string;
}

interface ProductChartProps {
  currentProduct: ProductData;
  batchProducts: ProductData[];
}

const ProductChart = ({ currentProduct, batchProducts }: ProductChartProps) => {
  const chartData = batchProducts.map(product => ({
    name: product.product_id,
    quality: product.quality_score,
    emissions: product.emissions,
    isCurrentProduct: product.product_id === currentProduct.product_id
  }));

  const avgQuality = batchProducts.reduce((sum, p) => sum + p.quality_score, 0) / batchProducts.length;
  const avgEmissions = batchProducts.reduce((sum, p) => sum + p.emissions, 0) / batchProducts.length;

  const getComparisonIcon = (value: number, average: number, isEmissions = false) => {
    const diff = value - average;
    if (Math.abs(diff) < 1) return <Minus className="h-4 w-4 text-muted-foreground" />;
    
    if (isEmissions) {
      return diff > 0 ? <TrendingUp className="h-4 w-4 text-destructive" /> : <TrendingDown className="h-4 w-4 text-success" />;
    } else {
      return diff > 0 ? <TrendingUp className="h-4 w-4 text-success" /> : <TrendingDown className="h-4 w-4 text-destructive" />;
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-success';
    if (score >= 70) return 'text-warning';
    return 'text-destructive';
  };

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="shadow-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Quality Score</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <span className={`text-2xl font-bold ${getScoreColor(currentProduct.quality_score)}`}>
                {currentProduct.quality_score}
              </span>
              {getComparisonIcon(currentProduct.quality_score, avgQuality)}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Batch avg: {avgQuality.toFixed(1)}
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">CO₂ Emissions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold text-foreground">
                {currentProduct.emissions} kg
              </span>
              {getComparisonIcon(currentProduct.emissions, avgEmissions, true)}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Batch avg: {avgEmissions.toFixed(1)} kg
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Expiry Date</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <span className="text-lg font-semibold text-foreground">
                {new Date(currentProduct.expiry_date).toLocaleDateString()}
              </span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {Math.ceil((new Date(currentProduct.expiry_date).getTime() - Date.now()) / (1000 * 60 * 60 * 24))} days remaining
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Quality Comparison Chart */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-foreground">Quality Score Comparison</CardTitle>
          <p className="text-sm text-muted-foreground">Compare with other products in batch {currentProduct.batch_id}</p>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis domain={[0, 100]} />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: 'calc(var(--radius) - 2px)'
                }}
              />
              <Bar 
                dataKey="quality" 
                fill="hsl(var(--primary))"
                radius={4}
              />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Emissions Comparison Chart */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-foreground">CO₂ Emissions Comparison</CardTitle>
          <p className="text-sm text-muted-foreground">Environmental impact across batch products</p>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: 'calc(var(--radius) - 2px)'
                }}
              />
              <Line 
                type="monotone" 
                dataKey="emissions" 
                stroke="hsl(var(--destructive))" 
                strokeWidth={3}
                dot={{ fill: 'hsl(var(--destructive))', strokeWidth: 2, r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
};

export default ProductChart;