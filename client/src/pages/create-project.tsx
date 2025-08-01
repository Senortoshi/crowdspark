import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import ShootingStars from "@/components/effects/shooting-stars";
import { useWallet } from "@/hooks/use-wallet";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { insertProjectSchema, type InsertProject } from "@shared/schema";

const projectCategories = [
  { id: "ideas", name: "Ideas" },
  { id: "funding-required", name: "Funding Required" },
  { id: "in-progress", name: "In Progress" },
  { id: "completed", name: "Completed" }
];

export default function CreateProject() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Debug: Check BSV library on component mount
  useEffect(() => {
    console.log('CreateProject mounted, BSV library check:', {
      bsvExists: !!window.bsv,
      windowKeys: Object.keys(window).filter(key => key.includes('bsv') || key.includes('BSV'))
    });
  }, []);

  const form = useForm<InsertProject>({
    resolver: zodResolver(insertProjectSchema),
    defaultValues: {
      title: "",
      description: "",
      category: "",
      fundingGoal: "",
      timeline: 8,
      creatorId: "temp-user-id", // TODO: Replace with actual user ID from auth
      deployerInfo: "",
      milestones: [],
      images: [],
    },
  });

  const { createWallet, downloadBackup } = useWallet();

  const createProjectMutation = useMutation({
    mutationFn: async (data: InsertProject) => {
      try {
        console.log('Starting project submission...', data);
        
        // Check if BSV library is available
        if (!window.bsv) {
          throw new Error('BSV wallet library not loaded. Please refresh the page.');
        }

        // Generate unique BSV address for this project
        const wallet = createWallet();
        console.log('Generated wallet for project:', { 
          address: wallet.address, 
          addressLength: wallet.address.length,
          title: data.title 
        });
        
        const projectData = {
          ...data,
          fundingAddress: wallet.address,
        };

        console.log('Submitting project data:', projectData);
        const response = await apiRequest("POST", "/api/projects", projectData);
        const project = await response.json();
        console.log('Project created successfully:', project);

        // Auto-download wallet backup with project name after a brief delay
        console.log('Triggering wallet backup download...');
        setTimeout(() => {
          const downloadSuccess = downloadBackup(data.title || `project-${Date.now()}`);
          
          if (!downloadSuccess) {
            console.warn('Wallet backup download may have failed');
            // Show toast notification to user
            toast({
              title: "Wallet Backup",
              description: "Please manually download your wallet backup from the project page for security.",
              variant: "destructive",
            });
          } else {
            toast({
              title: "Wallet Created",
              description: "Your wallet backup has been downloaded automatically. Keep it safe!",
            });
          }
        }, 200);

        return project;
      } catch (error) {
        console.error('Project creation error:', error);
        throw error;
      }
    },
    onSuccess: (project) => {
      toast({
        title: "Project Created Successfully!",
        description: `Your project is live with BSV address: ${project.fundingAddress?.slice(0, 8)}...${project.fundingAddress?.slice(-8)}. Wallet backup downloaded.`,
      });
      // Invalidate all related caches to update stats in real-time
      queryClient.invalidateQueries({ queryKey: ["/api/projects"] });
      queryClient.invalidateQueries({ queryKey: ["/api/stats/platform"] });
      queryClient.invalidateQueries({ queryKey: ["/api/stats/categories"] });
      setLocation(`/projects/${project.id}`);
    },
    onError: (error) => {
      toast({
        title: "Failed to create project",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertProject) => {
    console.log('Form submitted with data:', data);
    console.log('Form errors:', form.formState.errors);
    createProjectMutation.mutate(data);
  };

  return (
    <div className="min-h-screen bg-transparent relative">
      <div className="starfield-container">
        <div className="stars stars-1"></div>
        <div className="stars stars-2"></div>
        <div className="stars stars-3"></div>
        <div className="stars-twinkle star-twinkle-1"></div>
        <div className="stars-twinkle star-twinkle-2"></div>
        <div className="stars-twinkle star-twinkle-3"></div>
        <div className="stars-twinkle star-twinkle-4"></div>
        <div className="stars-twinkle star-twinkle-5"></div>
        <div className="stars-twinkle star-twinkle-6"></div>
        <div className="stars-twinkle star-twinkle-7"></div>
        <div className="stars-twinkle star-twinkle-8"></div>
      </div>
      <ShootingStars />
      <div className="relative z-10">
        <Header />
        
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center mb-12 starfield-content">
          <h1 className="text-4xl font-bold mb-4">Submit Your Project</h1>
          <p>
            Ready to bring your BSV innovation to life? Start by sharing your idea with our community.
          </p>
          </div>

          <Card>
          <CardHeader>
            <CardTitle>Project Details</CardTitle>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Project Title</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter your project title" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="category"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Project Category</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a category" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {projectCategories.slice(0, 2).map((category: { id: string; name: string }) => (
                            <SelectItem key={category.id} value={category.id}>
                              {category.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormDescription>
                        Start with "Ideas" to get community feedback, then move to "Funding Required"
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Description</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Describe your project in detail..."
                          className="min-h-[120px]"
                          {...field}
                        />
                      </FormControl>
                      <FormDescription>
                        Include your project's goals, technical approach, and expected impact on the BSV ecosystem
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="fundingGoal"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Funding Goal (BSV)</FormLabel>
                        <FormControl>
                          <Input 
                            type="number" 
                            step="0.00000001"
                            placeholder="0.00000000"
                            {...field}
                          />
                        </FormControl>
                        <FormDescription>
                          Enter the total BSV amount needed
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="timeline"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Timeline (weeks)</FormLabel>
                        <FormControl>
                          <Input 
                            type="number" 
                            placeholder="8"
                            {...field}
                            onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                          />
                        </FormControl>
                        <FormDescription>
                          Estimated project duration
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                {/* Contact Information */}
                <FormField
                  control={form.control}
                  name="deployerInfo"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Contact Information (Optional)</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="Email or other contact method for backers"
                          {...field}
                        />
                      </FormControl>
                      <FormDescription>
                        How should backers contact you? This information will be public.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />



                <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                  <div className="text-4xl mb-4">📷</div>
                  <p className="text-muted-foreground mb-2">Project images coming soon</p>
                  <p className="text-sm text-muted-foreground">File upload functionality will be available in the next update</p>
                </div>

                <Button 
                  type="submit" 
                  className="w-full" 
                  size="lg"
                  disabled={createProjectMutation.isPending}
                  onClick={() => {
                    console.log('Submit button clicked');
                    console.log('Form valid:', form.formState.isValid);
                    console.log('Form values:', form.getValues());
                    console.log('Form errors:', form.formState.errors);
                  }}
                >
                  {createProjectMutation.isPending ? "Submitting..." : "Submit Project"}
                </Button>
              </form>
            </Form>
          </CardContent>
          </Card>
        </div>
      </div>

      <Footer />
    </div>
  );
}
