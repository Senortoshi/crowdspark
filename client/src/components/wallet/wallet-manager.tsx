import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { Copy, Download, Send, Wallet } from "lucide-react";

interface WalletManagerProps {
  address: string;
  privateKey?: string;
  projectName?: string;
  onDownloadBackup: () => void;
  onSendBSV?: (toAddress: string, amount: number) => Promise<any>;
}

export function WalletManager({ 
  address, 
  privateKey, 
  projectName, 
  onDownloadBackup,
  onSendBSV 
}: WalletManagerProps) {
  const [sendAddress, setSendAddress] = useState("");
  const [sendAmount, setSendAmount] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { toast } = useToast();

  const copyAddress = () => {
    navigator.clipboard.writeText(address);
    toast({
      title: "Address Copied",
      description: "BSV address copied to clipboard",
    });
  };

  const handleSend = async () => {
    if (!onSendBSV) return;
    
    if (!sendAddress || !sendAmount) {
      toast({
        title: "Missing Information",
        description: "Please enter both address and amount",
        variant: "destructive",
      });
      return;
    }

    const amount = parseFloat(sendAmount);
    if (isNaN(amount) || amount <= 0) {
      toast({
        title: "Invalid Amount",
        description: "Please enter a valid BSV amount",
        variant: "destructive",
      });
      return;
    }

    setIsSending(true);
    try {
      const result = await onSendBSV(sendAddress, amount);
      toast({
        title: "Transaction Sent",
        description: result.message || `Sent ${amount} BSV to ${sendAddress}`,
      });
      setSendAddress("");
      setSendAmount("");
      setIsDialogOpen(false);
    } catch (error) {
      toast({
        title: "Transaction Failed",
        description: error instanceof Error ? error.message : "Failed to send BSV",
        variant: "destructive",
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Wallet className="h-5 w-5" />
          Project Funding Wallet
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Label>BSV Address</Label>
          <div className="flex gap-2 mt-1">
            <Input 
              value={address} 
              readOnly 
              className="font-mono text-xs break-all pr-2"
            />
            <Button size="sm" variant="outline" onClick={copyAddress} className="flex-shrink-0">
              <Copy className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <Button 
            variant="outline" 
            onClick={onDownloadBackup}
            className="w-full"
            size="sm"
          >
            <Download className="h-4 w-4 mr-2" />
            Download Backup
          </Button>

          {onSendBSV && (
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button className="w-full" size="sm">
                  <Send className="h-4 w-4 mr-2" />
                  Send BSV
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Send BSV</DialogTitle>
                  <DialogDescription>
                    Send BSV from your project wallet to another address
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="send-address">Recipient Address</Label>
                    <Input
                      id="send-address"
                      value={sendAddress}
                      onChange={(e) => setSendAddress(e.target.value)}
                      placeholder="1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa"
                      className="font-mono"
                    />
                  </div>
                  <div>
                    <Label htmlFor="send-amount">Amount (BSV)</Label>
                    <Input
                      id="send-amount"
                      type="number"
                      step="0.00000001"
                      value={sendAmount}
                      onChange={(e) => setSendAmount(e.target.value)}
                      placeholder="0.001"
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button 
                      variant="outline" 
                      onClick={() => setIsDialogOpen(false)}
                      className="flex-1"
                    >
                      Cancel
                    </Button>
                    <Button 
                      onClick={handleSend}
                      disabled={isSending}
                      className="flex-1"
                    >
                      {isSending ? "Sending..." : "Send BSV"}
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          )}
        </div>

        <p className="text-sm text-muted-foreground">
          This wallet was automatically generated for this project. Keep your backup file safe!
        </p>
      </CardContent>
    </Card>
  );
}