import { useLocation } from "wouter";
import CreateProject from "./create-project";

// Redirect component for backward compatibility
// This ensures /submit-project route works the same as /create-project
export default function SubmitProject() {
  const [, setLocation] = useLocation();
  
  // Redirect to create-project since they serve the same purpose
  setLocation("/create-project");
  
  // Render the CreateProject component directly
  return <CreateProject />;
}
