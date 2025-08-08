import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { ArrowRight, ArrowLeft, CheckCircle, Upload, Plus } from 'lucide-react';

const projectIntakeSchema = z.object({
  // Contact Information
  fullName: z.string().min(1, 'Full name is required'),
  companyName: z.string().min(1, 'Company/Brand name is required'),
  contactEmail: z.string().email('Valid email is required'),
  
  // Project Details
  projectType: z.string().min(1, 'Please select a project type'),
  projectDescription: z.string().min(1, 'Please provide a description'),
  goalsKpis: z.string().min(1, 'Please describe your goals/KPIs'),
  
  // Timeline & Preferences
  timeline: z.string().min(1, 'Please provide your deadline/timeline'),
  styleInspiration: z.string().optional(),
  communicationStyle: z.string().min(1, 'Please select your preferred communication style'),
  
  // Additional Information
  supportingFiles: z.array(z.string()).optional().default([]),
  additionalNotes: z.string().optional()
});

type ProjectIntakeForm = z.infer<typeof projectIntakeSchema>;

const PROJECT_TYPES = [
  { value: 'website', label: 'Website', icon: '🌐', description: 'Web applications, landing pages, e-commerce sites' },
  { value: 'game', label: 'Game', icon: '🎮', description: 'Video games, mobile games, interactive experiences' },
  { value: 'automation', label: 'Automation', icon: '⚙️', description: 'Business process automation, workflows, integrations' },
  { value: 'ai-agent', label: 'AI Agent', icon: '🤖', description: 'Chatbots, AI assistants, intelligent automation' },
  { value: 'other', label: 'Other', icon: '💡', description: 'Custom solutions, specialized projects' }
];

const COMMUNICATION_STYLES = [
  { value: 'formal', label: 'Formal', icon: '🎯', description: 'Professional, structured communication' },
  { value: 'friendly', label: 'Friendly', icon: '😊', description: 'Casual, warm, personal approach' },
  { value: 'fast', label: 'Fast', icon: '⚡', description: 'Quick updates, concise messages' },
  { value: 'detailed', label: 'Detailed', icon: '📋', description: 'Comprehensive reports, thorough explanations' },
  { value: 'visual', label: 'Visual', icon: '📊', description: 'Charts, mockups, visual presentations' }
];

interface ProjectIntakeFormProps {
  onComplete: (data: ProjectIntakeForm & { agentTone: string; agentAvatar: string; timelineTemplate: string; onboardingMessage: string }) => void;
}

export function ProjectIntakeForm({ onComplete }: ProjectIntakeFormProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 3;

  const form = useForm<ProjectIntakeForm>({
    resolver: zodResolver(projectIntakeSchema),
    defaultValues: {
      fullName: '',
      companyName: '',
      contactEmail: '',
      projectType: '',
      projectDescription: '',
      goalsKpis: '',
      timeline: '',
      styleInspiration: '',
      communicationStyle: '',
      supportingFiles: [],
      additionalNotes: ''
    }
  });

  const onSubmit = (data: ProjectIntakeForm) => {
    // Implement the logic from the document:
    // - Triggers dashboard generation
    // - Chooses agent tone + visual avatar (based on style + communication preference)
    // - Builds onboarding message
    // - Sets up timeline with placeholder tasks
    // - Kicks off first agent message or welcome video

    const enhancedData = {
      ...data,
      // Add agent assignment logic based on communication style
      agentTone: getAgentTone(data.communicationStyle),
      agentAvatar: getAgentAvatar(data.communicationStyle),
      // Generate timeline template based on project type
      timelineTemplate: getTimelineTemplate(data.projectType),
      // Create personalized onboarding message
      onboardingMessage: generateOnboardingMessage(data)
    };

    onComplete(enhancedData);
  };

  // Helper functions to implement document logic
  const getAgentTone = (communicationStyle: string): string => {
    const toneMap = {
      'formal': 'professional',
      'friendly': 'casual',
      'fast': 'efficient',
      'detailed': 'thorough',
      'visual': 'creative'
    };
    return toneMap[communicationStyle as keyof typeof toneMap] || 'professional';
  };

  const getAgentAvatar = (communicationStyle: string): string => {
    const avatarMap = {
      'formal': 'professional-suit',
      'friendly': 'casual-smile',
      'fast': 'energetic-runner',
      'detailed': 'analyst-glasses',
      'visual': 'designer-creative'
    };
    return avatarMap[communicationStyle as keyof typeof avatarMap] || 'professional-suit';
  };

  const getTimelineTemplate = (projectType: string): string => {
    const templateMap = {
      'website': 'web-development-phases',
      'game': 'game-development-cycle',
      'automation': 'automation-implementation',
      'ai-agent': 'ai-development-sprint',
      'other': 'custom-project-phases'
    };
    return templateMap[projectType as keyof typeof templateMap] || 'custom-project-phases';
  };

  const generateOnboardingMessage = (data: ProjectIntakeForm): string => {
    return `Welcome ${data.fullName}! I'm excited to help ${data.companyName} with your ${data.projectType} project. Based on your goals (${data.goalsKpis}) and preferred ${data.communicationStyle} communication style, I've set up your personalized dashboard. Let's create something amazing together!`;
  };

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const progress = (currentStep / totalSteps) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
            Welcome to FlipTech Pro
          </h1>
          <p className="text-lg text-gray-600 mb-6">
            Let's create your personalized project dashboard in just 3 simple steps
          </p>
          
          {/* Progress Bar */}
          <div className="max-w-md mx-auto mb-2">
            <Progress value={progress} className="h-3" />
          </div>
          <p className="text-sm text-gray-500">
            Step {currentStep} of {totalSteps}
          </p>
        </div>

        <div className="backdrop-blur-md bg-white/70 border border-white/50 rounded-3xl shadow-2xl overflow-hidden">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="p-8 space-y-8">
              
              {/* Step 1: Contact Information */}
              {currentStep === 1 && (
                <div className="space-y-6">
                  <div className="text-center mb-8">
                    <h2 className="text-2xl font-semibold text-gray-800 mb-2">Contact Information</h2>
                    <p className="text-gray-600">Tell us about yourself and your organization</p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="fullName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-gray-700 font-medium">Full Name *</FormLabel>
                          <FormControl>
                            <Input 
                              {...field} 
                              placeholder="Your full name" 
                              className="bg-white/60 border-white/60 focus:border-blue-400 focus:bg-white/80 transition-all duration-200"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="companyName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-gray-700 font-medium">Company / Brand Name *</FormLabel>
                          <FormControl>
                            <Input 
                              {...field} 
                              placeholder="Your company or brand name" 
                              className="bg-white/60 border-white/60 focus:border-blue-400 focus:bg-white/80 transition-all duration-200"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="contactEmail"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-700 font-medium">Email Address *</FormLabel>
                        <FormControl>
                          <Input 
                            {...field} 
                            type="email" 
                            placeholder="your.email@company.com" 
                            className="bg-white/60 border-white/60 focus:border-blue-400 focus:bg-white/80 transition-all duration-200"
                          />
                        </FormControl>
                        <FormDescription className="text-gray-500">
                          We'll use this for notifications and dashboard access
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              )}

              {/* Step 2: Project Details */}
              {currentStep === 2 && (
                <div className="space-y-6">
                  <div className="text-center mb-8">
                    <h2 className="text-2xl font-semibold text-gray-800 mb-2">Project Details</h2>
                    <p className="text-gray-600">Help us understand your project requirements</p>
                  </div>

                  <FormField
                    control={form.control}
                    name="projectType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-700 font-medium">Project Type *</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="bg-white/60 border-white/60 focus:border-blue-400 focus:bg-white/80 transition-all duration-200">
                              <SelectValue placeholder="Select your project type" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {PROJECT_TYPES.map((type) => (
                              <SelectItem key={type.value} value={type.value}>
                                <div className="flex items-center gap-3">
                                  <span className="text-lg">{type.icon}</span>
                                  <div>
                                    <p className="font-medium">{type.label}</p>
                                    <p className="text-sm text-gray-500">{type.description}</p>
                                  </div>
                                </div>
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="projectDescription"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-700 font-medium">Project Description *</FormLabel>
                        <FormControl>
                          <Textarea 
                            {...field} 
                            placeholder="Describe your project in detail. What are you looking to build? What features or functionality do you need?"
                            className="bg-white/60 border-white/60 focus:border-blue-400 focus:bg-white/80 transition-all duration-200 min-h-[120px]"
                          />
                        </FormControl>
                        <FormDescription className="text-gray-500">
                          Minimum 20 characters. The more detail you provide, the better we can tailor your dashboard.
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="goalsKpis"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-700 font-medium">Goals / KPIs *</FormLabel>
                        <FormControl>
                          <Textarea 
                            {...field} 
                            placeholder="What are your main goals for this project? How will you measure success?"
                            className="bg-white/60 border-white/60 focus:border-blue-400 focus:bg-white/80 transition-all duration-200"
                          />
                        </FormControl>
                        <FormDescription className="text-gray-500">
                          e.g., "Increase online sales by 25%", "Reduce manual work by 50%", "Launch by Q2 2024"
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
                        <FormLabel className="text-gray-700 font-medium">Deadline / Timeline *</FormLabel>
                        <FormControl>
                          <Input 
                            {...field} 
                            placeholder="When do you need this completed? e.g., '3 months', 'End of Q2', 'ASAP'"
                            className="bg-white/60 border-white/60 focus:border-blue-400 focus:bg-white/80 transition-all duration-200"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              )}

              {/* Step 3: Preferences & Additional Info */}
              {currentStep === 3 && (
                <div className="space-y-6">
                  <div className="text-center mb-8">
                    <h2 className="text-2xl font-semibold text-gray-800 mb-2">Preferences & Additional Info</h2>
                    <p className="text-gray-600">Customize your dashboard experience</p>
                  </div>

                  <FormField
                    control={form.control}
                    name="communicationStyle"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-700 font-medium">Preferred Communication Style *</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="bg-white/60 border-white/60 focus:border-blue-400 focus:bg-white/80 transition-all duration-200">
                              <SelectValue placeholder="How would you like us to communicate with you?" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {COMMUNICATION_STYLES.map((style) => (
                              <SelectItem key={style.value} value={style.value}>
                                <div className="flex items-center gap-3">
                                  <span className="text-lg">{style.icon}</span>
                                  <div>
                                    <p className="font-medium">{style.label}</p>
                                    <p className="text-sm text-gray-500">{style.description}</p>
                                  </div>
                                </div>
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormDescription className="text-gray-500">
                          This will help us assign the right AI agent tone and communication approach
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="styleInspiration"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-700 font-medium">Style / Inspiration Links</FormLabel>
                        <FormControl>
                          <Textarea 
                            {...field} 
                            placeholder="Share any websites, designs, or references that inspire you (optional)"
                            className="bg-white/60 border-white/60 focus:border-blue-400 focus:bg-white/80 transition-all duration-200"
                          />
                        </FormControl>
                        <FormDescription className="text-gray-500">
                          Include URLs or describe styles you like - this helps us match your vision
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="additionalNotes"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-700 font-medium">Additional Notes / Special Requests</FormLabel>
                        <FormControl>
                          <Textarea 
                            {...field} 
                            placeholder="Any other details, requirements, or special requests? (optional)"
                            className="bg-white/60 border-white/60 focus:border-blue-400 focus:bg-white/80 transition-all duration-200"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="bg-white/50 border border-white/60 rounded-xl p-6">
                    <h3 className="font-medium text-gray-700 mb-3 flex items-center gap-2">
                      <Upload className="w-5 h-5" />
                      Upload Supporting Files
                    </h3>
                    <p className="text-gray-600 text-sm mb-4">
                      Upload any logos, mockups, documents, or reference materials that will help us understand your project better.
                    </p>
                    <Button 
                      type="button" 
                      variant="outline"
                      className="bg-white/50 border-white/60 text-gray-700 hover:bg-white/70 hover:border-white/80"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Choose Files
                    </Button>
                    <p className="text-xs text-gray-500 mt-2">Supported formats: PDF, PNG, JPG, GIF, DOC, TXT (Max 10MB)</p>
                  </div>
                </div>
              )}

              {/* Navigation */}
              <div className="flex justify-between items-center pt-6">
                <Button
                  type="button"
                  variant="outline"
                  onClick={prevStep}
                  disabled={currentStep === 1}
                  className="bg-white/50 border-white/60 text-gray-700 hover:bg-white/70 hover:border-white/80 backdrop-blur-sm h-12 px-8 rounded-xl transition-all duration-300 disabled:opacity-50 shadow-sm"
                >
                  <ArrowLeft className="w-5 h-5 mr-2" />
                  Previous
                </Button>
                
                {currentStep < totalSteps ? (
                  <Button 
                    type="button" 
                    onClick={nextStep}
                    className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white border-0 h-12 px-8 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
                  >
                    Next Step
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                ) : (
                  <Button 
                    type="submit"
                    className="bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 text-white border-0 h-12 px-8 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
                  >
                    <CheckCircle className="w-5 h-5 mr-2" />
                    Create My Dashboard
                  </Button>
                )}
              </div>
            </form>
          </Form>
        </div>
      </div>
    </div>
  );
}