import { useEffect, useRef } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { Project } from "@shared/schema";

export function AutoSyncProvider({ children }: { children: React.ReactNode }) {
  const queryClient = useQueryClient();
  const syncInProgress = useRef(false);
  const lastSyncResults = useRef<Map<string, string>>(new Map());
  
  const { data: projects = [] } = useQuery<Project[]>({
    queryKey: ["/api/projects"],
  });

  useEffect(() => {
    if (projects.length === 0) return;

    const syncProjectFunding = async (project: Project) => {
      if (!project.fundingAddress || syncInProgress.current) return;
      
      try {
        const response = await apiRequest("POST", `/api/projects/${project.id}/sync-blockchain`);
        const result = await response.json();
        
        if (result.success) {
          const previousBalance = lastSyncResults.current.get(project.id);
          const currentBalance = result.actualBalance;
          
          // Only invalidate queries if balance changed
          if (previousBalance !== currentBalance) {
            lastSyncResults.current.set(project.id, currentBalance);
            
            // Invalidate all relevant queries to update UI immediately
            queryClient.invalidateQueries({ queryKey: ["/api/projects"] });
            queryClient.invalidateQueries({ queryKey: [`/api/projects/${project.id}`] });
            queryClient.invalidateQueries({ queryKey: ["/api/stats/platform"] });
            queryClient.invalidateQueries({ queryKey: ["/api/stats/categories"] });
            
            console.log(`✓ Funding update detected for ${project.title}: ₿${currentBalance}`);
          }
        }
      } catch (error) {
        console.error('Auto-sync failed for project:', project.id, error);
      }
    };

    // Real-time sync every 1 second for all projects
    const syncAllProjects = async () => {
      if (syncInProgress.current) return;
      syncInProgress.current = true;
      
      try {
        // Sync all projects in parallel for faster updates
        await Promise.all(projects.map(project => syncProjectFunding(project)));
      } finally {
        syncInProgress.current = false;
      }
    };

    // Initialize sync tracking
    projects.forEach(project => {
      if (!lastSyncResults.current.has(project.id)) {
        lastSyncResults.current.set(project.id, project.fundingRaised || "0");
      }
    });

    // Start immediate sync
    syncAllProjects();
    
    // Real-time monitoring every 1 second
    const realTimeSync = setInterval(syncAllProjects, 1000);

    return () => {
      clearInterval(realTimeSync);
      syncInProgress.current = false;
    };
  }, [projects, queryClient]);

  return <>{children}</>;
}