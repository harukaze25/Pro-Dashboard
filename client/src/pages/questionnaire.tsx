import { ProjectIntakeForm } from '@/components/questionnaire/project-intake-form';
import { useLocation } from 'wouter';
import { useToast } from '@/hooks/use-toast';

export default function QuestionnairePage() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const handleQuestionnaireComplete = (data: any) => {
    // For demo purposes, just redirect to the existing dashboard
    toast({
      title: "Dashboard Created!",
      description: "Your personalized project dashboard has been created successfully.",
    });
    
    // Redirect to the existing dashboard page for demo
    setLocation('/dashboard');
  };

  return (
    <ProjectIntakeForm 
      onComplete={handleQuestionnaireComplete}
    />
  );
}