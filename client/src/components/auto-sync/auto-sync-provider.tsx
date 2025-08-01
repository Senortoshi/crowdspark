import { useEffect } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { Project } from "@shared/schema";

export function AutoSyncProvider({ children }: { children: React.ReactNode }) {
  const queryClient = useQueryClient();
  
  const { data: projects = [] } = useQuery<Project[]>({
    queryKey: ["/api/projects"],
  });

  useEffect(() => {
    if (projects.length === 0) return;

    const syncProjectFunding = async (project: Project) => {
      if (!project.fundingAddress) return;
      
      try {
        const response = await apiRequest("POST", `/api/projects/${project.id}/sync-blockchain`);
        const result = await response.json();
        
        if (result.success) {
          // Invalidate queries to update UI with new funding data
          queryClient.invalidateQueries({ queryKey: ["/api/projects"] });
          queryClient.invalidateQueries({ queryKey: [`/api/projects/${project.id}`] });
          queryClient.invalidateQueries({ queryKey: ["/api/stats/platform"] });
          queryClient.invalidateQueries({ queryKey: ["/api/stats/categories"] });
        }
      } catch (error) {
        console.error('Auto-sync failed for project:', project.id, error);
      }
    };

    // Auto-sync all projects every 30 seconds
    const syncAllProjects = async () => {
      for (const project of projects) {
        await syncProjectFunding(project);
        // Small delay between requests to avoid API rate limits
        await new Promise(resolve => setTimeout(resolve, 1000));
      }
    };

    // Initial sync after 5 seconds
    const initialSync = setTimeout(syncAllProjects, 5000);
    
    // Periodic sync every 30 seconds
    const intervalSync = setInterval(syncAllProjects, 30000);

    return () => {
      clearTimeout(initialSync);
      clearInterval(intervalSync);
    };
  }, [projects, queryClient]);

  return <>{children}</>;
}