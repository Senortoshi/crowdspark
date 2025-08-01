import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { RefreshCw, Check } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { FundingIndicator } from "@/components/real-time/funding-indicator";
import type { Project } from "@shared/schema";

interface SyncFundingProps {
  project: Project;
}

export default function SyncFunding({ project }: SyncFundingProps) {
  const [lastSynced, setLastSynced] = useState<Date | null>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const syncMutation = useMutation({
    mutationFn: async () => {
      const response = await apiRequest("POST", `/api/projects/${project.id}/sync-blockchain`);
      return await response.json();
    },
    onSuccess: (data) => {
      setLastSynced(new Date());
      toast({
        title: "Blockchain Sync Complete",
        description: `Updated funding: ₿${data.actualBalance} BSV`,
      });
      
      // Invalidate all related queries to update the UI
      queryClient.invalidateQueries({ queryKey: ["/api/projects"] });
      queryClient.invalidateQueries({ queryKey: [`/api/projects/${project.id}`] });
      queryClient.invalidateQueries({ queryKey: ["/api/stats/platform"] });
      queryClient.invalidateQueries({ queryKey: ["/api/stats/categories"] });
    },
    onError: (error: any) => {
      toast({
        title: "Sync Failed",
        description: error.message || "Failed to sync with blockchain",
        variant: "destructive",
      });
    },
  });

  const handleSync = () => {
    syncMutation.mutate();
  };

  return (
    <div className="bg-card rounded-lg p-4 border border-border">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-medium text-card-foreground">Blockchain Monitoring</h3>
          <p className="text-xs text-muted-foreground">
            Auto-syncing every second with BSV blockchain
          </p>
        </div>
        <FundingIndicator />
      </div>
      
      <div className="space-y-3">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">BSV Address:</span>
          <code className="text-xs bg-muted px-2 py-1 rounded">
            {project.fundingAddress?.slice(0, 12)}...{project.fundingAddress?.slice(-8)}
          </code>
        </div>
        
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Current Balance:</span>
          <span className="font-medium text-card-foreground">
            ₿{project.fundingRaised || "0.00000000"}
          </span>
        </div>
        
        {lastSynced && (
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Last Synced:</span>
            <span className="text-xs text-muted-foreground">
              {lastSynced.toLocaleTimeString()}
            </span>
          </div>
        )}
        
        <Button 
          onClick={handleSync}
          disabled={syncMutation.isPending}
          size="sm"
          className="w-full"
        >
          {syncMutation.isPending ? (
            <>
              <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
              Syncing...
            </>
          ) : (
            <>
              <RefreshCw className="mr-2 h-4 w-4" />
              Sync with Blockchain
            </>
          )}
        </Button>
        
        <div className="text-xs text-muted-foreground text-center">
          Real-time monitoring via WhatsOnChain API
        </div>
      </div>
    </div>
  );
}