import { useState } from "react";
import { useLocation } from "wouter";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import ShootingStars from "@/components/effects/shooting-stars";
import { WalletConnector } from "@/components/wallet/wallet-connector";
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

  const form = useForm<InsertProject>({
    resolver: zodResolver(insertProjectSchema),
    defaultValues: {
      title: "",
      description: "",
      category: "",
      fundingGoal: "",
      timeline: 8,
      creatorId: "temp-user-id", // TODO: Replace with actual user ID from auth
      fundingAddress: "",
      deployerInfo: "",
      milestones: [],
      images: [],
    },
  });

  const handleWalletCreated = (address: string) => {
    form.setValue("fundingAddress", address);
  };

  const createProjectMutation = useMutation({
    mutationFn: async (data: InsertProject) => {
      const response = await apiRequest("POST", "/api/projects", data);
      return response.json();
    },
    onSuccess: (project) => {
      toast({
        title: "Project created successfully!",
        description: "Your project has been submitted and is now live.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/projects"] });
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

                {/* Wallet Integration Section */}
                <div className="space-y-4">
                  <h3 className="text-lg font-medium">Funding Wallet</h3>
                  <p className="text-sm text-muted-foreground">
                    Create a BSV wallet address to receive project funding. Your private keys remain secure and only you will have access.
                  </p>
                  
                  <WalletConnector 
                    projectName={form.watch("title") || "project"}
                    onWalletCreated={handleWalletCreated}
                    showCreateOnly={!form.watch("fundingAddress")}
                  />

                  <FormField
                    control={form.control}
                    name="fundingAddress"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Funding Address</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="BSV address will appear here after wallet creation" 
                            {...field}
                            readOnly
                            className="bg-muted"
                          />
                        </FormControl>
                        <FormDescription>
                          This BSV address will receive all project funding
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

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
                </div>

                <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                  <div className="text-4xl mb-4">📷</div>
                  <p className="text-muted-foreground mb-2">Project images coming soon</p>
                  <p className="text-sm text-muted-foreground">File upload functionality will be available in the next update</p>
                </div>

                <Button 
                  type="submit" 
                  className="w-full" 
                  size="lg"
                  disabled={createProjectMutation.isPending || !form.watch("fundingAddress")}
                >
                  {createProjectMutation.isPending ? "Creating..." : "Submit Project Proposal"}
                </Button>
                
                {!form.watch("fundingAddress") && (
                  <p className="text-sm text-muted-foreground text-center">
                    Please create a funding wallet before submitting your project
                  </p>
                )}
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
