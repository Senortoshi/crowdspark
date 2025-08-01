import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useWallet } from '@/hooks/use-wallet';
import { Wallet, Download, LogOut, Key, Copy, Check } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface WalletConnectorProps {
  projectName?: string;
  onWalletCreated?: (address: string) => void;
  showCreateOnly?: boolean;
}

export function WalletConnector({ projectName, onWalletCreated, showCreateOnly = false }: WalletConnectorProps) {
  const { walletInfo, isLoading, createWallet, downloadBackup, clearWallet, hasWallet } = useWallet();
  const { toast } = useToast();
  const [isOpen, setIsOpen] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopySuccess(true);
      toast({
        title: "Address Copied",
        description: "BSV address copied to clipboard",
      });
      setTimeout(() => setCopySuccess(false), 2000);
    } catch (err) {
      toast({
        title: "Copy Failed",
        description: "Failed to copy address to clipboard",
        variant: "destructive",
      });
    }
  };

  const handleCreateWallet = async () => {
    try {
      const wallet = createWallet();
      toast({
        title: "Wallet Created Successfully",
        description: `Your new BSV address: ${wallet.address.slice(0, 8)}...${wallet.address.slice(-8)}`,
      });
      
      if (onWalletCreated) {
        onWalletCreated(wallet.address);
      }
      
      // Auto-download backup for project submissions
      if (projectName) {
        setTimeout(() => downloadBackup(projectName), 500);
      }
      
      setIsOpen(false);
    } catch (error) {
      toast({
        title: "Error Creating Wallet",
        description: "Failed to create new wallet. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleDownloadBackup = () => {
    try {
      downloadBackup(projectName);
      toast({
        title: "Backup Downloaded",
        description: "Your wallet backup has been saved as a JSON file.",
      });
    } catch (error) {
      toast({
        title: "Backup Failed",
        description: "Failed to create wallet backup.",
        variant: "destructive",
      });
    }
  };

  const handleClearWallet = () => {
    clearWallet();
    toast({
      title: "Wallet Cleared",
      description: "Your wallet has been removed from this browser.",
    });
    setIsOpen(false);
  };

  if (showCreateOnly && !hasWallet) {
    return (
      <Card className="border-2 border-dashed border-primary/20 bg-primary/5">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wallet className="h-5 w-5" />
            Create Funding Wallet
          </CardTitle>
          <CardDescription>
            Create a new BSV wallet address for receiving project funding. 
            Your private keys will only be stored locally and can be backed up as a JSON file.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button 
            onClick={handleCreateWallet} 
            disabled={isLoading}
            className="w-full"
          >
            {isLoading ? "Creating..." : "Create New Wallet"}
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant={hasWallet ? "outline" : "default"} className="flex items-center gap-2">
          <Wallet className="h-4 w-4" />
          {hasWallet ? "Manage Wallet" : "Connect Wallet"}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>
            {hasWallet ? "Wallet Management" : "BSV Wallet Connection"}
          </DialogTitle>
          <DialogDescription>
            {hasWallet 
              ? "Manage your BSV wallet for the crowdfunding platform"
              : "Create or connect a BSV wallet to submit projects and receive funding"
            }
          </DialogDescription>
        </DialogHeader>

        {hasWallet ? (
          <div className="space-y-4">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm">Current Wallet</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <Key className="h-4 w-4 text-muted-foreground" />
                  <span className="font-mono">
                    {walletInfo?.address.slice(0, 12)}...{walletInfo?.address.slice(-12)}
                  </span>
                </div>
              </CardContent>
            </Card>

            <div className="flex gap-2">
              <Button 
                onClick={handleDownloadBackup}
                variant="outline" 
                className="flex-1 flex items-center gap-2"
              >
                <Download className="h-4 w-4" />
                Download Backup
              </Button>
              <Button 
                onClick={handleClearWallet}
                variant="destructive" 
                className="flex-1 flex items-center gap-2"
              >
                <LogOut className="h-4 w-4" />
                Clear Wallet
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <Card className="border-primary/20 bg-primary/5">
              <CardContent className="pt-6">
                <div className="text-center space-y-3">
                  <Wallet className="h-12 w-12 mx-auto text-primary" />
                  <div>
                    <h3 className="font-semibold">Create New Wallet</h3>
                    <p className="text-sm text-muted-foreground">
                      Generate a new BSV wallet address for receiving funds
                    </p>
                  </div>
                  <Button 
                    onClick={handleCreateWallet} 
                    disabled={isLoading}
                    className="w-full"
                  >
                    {isLoading ? "Creating..." : "Create New Wallet"}
                  </Button>
                </div>
              </CardContent>
            </Card>
            
            <div className="text-xs text-muted-foreground space-y-1">
              <p>• Your private keys are stored locally in your browser</p>
              <p>• Download the JSON backup to secure your wallet</p>
              <p>• The platform never stores your private keys</p>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}