import { useEffect, useRef, useState } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';
import { Camera, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';

interface QRScannerProps {
  onResult?: (result: string) => void;
  onClose?: () => void;
}

const QRScanner = ({ onResult, onClose }: QRScannerProps) => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const scannerRef = useRef<Html5QrcodeScanner | null>(null);
  const [isScanning, setIsScanning] = useState(false);

  useEffect(() => {
    const qrCodeSuccessCallback = (decodedText: string) => {
      if (onResult) {
        onResult(decodedText);
      } else {
        // Extract product ID from QR code
        const productId = decodedText.includes('product/') 
          ? decodedText.split('product/')[1] 
          : decodedText;
        
        toast({
          title: "QR Code Scanned!",
          description: `Product ID: ${productId}`,
        });
        
        navigate(`/product/${productId}`);
      }
      
      // Stop scanner after successful scan
      if (scannerRef.current) {
        scannerRef.current.clear();
      }
    };

    const qrCodeErrorCallback = (error: string) => {
      // Only log errors in development
      if (process.env.NODE_ENV === 'development') {
        console.log('QR scan error:', error);
      }
    };

    const config = {
      fps: 10,
      qrbox: { width: 250, height: 250 },
      aspectRatio: 1.0,
      supportedScanTypes: [],
    };

    scannerRef.current = new Html5QrcodeScanner(
      "qr-reader",
      config,
      false
    );

    scannerRef.current.render(qrCodeSuccessCallback, qrCodeErrorCallback);
    setIsScanning(true);

    return () => {
      if (scannerRef.current) {
        scannerRef.current.clear().catch(console.error);
      }
    };
  }, [navigate, onResult, toast]);

  const handleClose = () => {
    if (scannerRef.current) {
      scannerRef.current.clear();
    }
    setIsScanning(false);
    if (onClose) {
      onClose();
    }
  };

  return (
    <Card className="p-6 max-w-md mx-auto bg-background border shadow-walmart">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Camera className="h-5 w-5 text-primary" />
          <h3 className="text-lg font-semibold text-foreground">Scan QR Code</h3>
        </div>
        {onClose && (
          <Button variant="ghost" size="sm" onClick={handleClose}>
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>
      
      <div 
        id="qr-reader" 
        className="w-full"
        style={{ 
          border: 'none',
          backgroundColor: 'transparent'
        }}
      />
      
      {isScanning && (
        <div className="mt-4 text-center">
          <p className="text-sm text-muted-foreground">
            Point your camera at a QR code to scan
          </p>
        </div>
      )}
    </Card>
  );
};

export default QRScanner;