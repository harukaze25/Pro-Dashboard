import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface DeliverablesTabProps {
  projectId: string;
}

export default function DeliverablesTab({ projectId }: DeliverablesTabProps) {
  const [fileFilter, setFileFilter] = useState("all");
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: deliverables } = useQuery({
    queryKey: ['/api/projects', projectId, 'deliverables'],
  });

  const uploadMutation = useMutation({
    mutationFn: async (formData: FormData) => {
      const response = await fetch(`/api/projects/${projectId}/deliverables`, {
        method: 'POST',
        body: formData,
      });
      if (!response.ok) throw new Error('Upload failed');
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/projects', projectId, 'deliverables'] });
      toast({
        title: "File uploaded",
        description: "Your file has been successfully uploaded.",
      });
    },
    onError: () => {
      toast({
        title: "Upload failed",
        description: "Failed to upload file. Please try again.",
        variant: "destructive",
      });
    }
  });

  const mockDeliverables = [
    {
      id: "1",
      fileName: "Project Requirements Document v2.1.pdf",
      description: "Complete technical and functional requirements for the e-commerce platform.",
      fileSize: 2400000,
      status: "new",
      version: "2.1",
      createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
      uploadedBy: "Alex Thompson"
    },
    {
      id: "2",
      fileName: "User Journey Wireframes.figma",
      description: "Interactive wireframes showing user flows for product discovery and checkout.",
      fileSize: 1800000,
      status: "in_review", 
      version: "1.0",
      createdAt: new Date(Date.now() - 30 * 60 * 1000),
      uploadedBy: "Alex Thompson"
    },
    {
      id: "3",
      fileName: "Technical Architecture Diagram.pdf",
      description: "System architecture overview including database design and API structure.",
      fileSize: 950000,
      status: "approved",
      version: "1.0", 
      createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
      uploadedBy: "Alex Thompson"
    }
  ];

  const currentDeliverables = (deliverables as any[]) || mockDeliverables;

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);
    formData.append('uploadedBy', 'demo-user-1');
    formData.append('description', `Uploaded ${file.name}`);

    uploadMutation.mutate(formData);
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    
    if (hours < 1) return "30 minutes ago";
    if (hours < 24) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    return "Yesterday";
  };

  const getFileIcon = (fileName: string) => {
    if (fileName.includes('.pdf')) return { icon: 'fas fa-file-pdf', color: 'text-red-600', bg: 'bg-red-100' };
    if (fileName.includes('.figma')) return { icon: 'fas fa-image', color: 'text-blue-600', bg: 'bg-blue-100' };
    return { icon: 'fas fa-file', color: 'text-gray-600', bg: 'bg-gray-100' };
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'new': return <Badge className="bg-fliptech-green">New</Badge>;
      case 'in_review': return <Badge className="bg-yellow-500">In Review</Badge>;
      case 'approved': return <Badge className="bg-fliptech-green">Approved</Badge>;
      default: return <Badge variant="secondary">{status}</Badge>;
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* File Upload Area */}
      <div className="lg:col-span-2">
        {/* Upload Zone */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Upload Files</h3>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-fliptech-green transition-colors cursor-pointer">
              <i className="fas fa-cloud-upload-alt text-4xl text-gray-400 mb-4"></i>
              <p className="text-lg font-medium text-gray-900 mb-2">Drag & drop files here</p>
              <p className="text-gray-500 mb-4">or click to browse</p>
              <input
                type="file"
                id="file-upload"
                className="hidden"
                onChange={handleFileUpload}
                multiple
              />
              <Button 
                onClick={() => document.getElementById('file-upload')?.click()}
                className="bg-fliptech-green hover:bg-fliptech-green-dark"
                disabled={uploadMutation.isPending}
              >
                {uploadMutation.isPending ? 'Uploading...' : 'Choose Files'}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Files List */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Project Files</h3>
              <Select value={fileFilter} onValueChange={setFileFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Files</SelectItem>
                  <SelectItem value="documents">Documents</SelectItem>
                  <SelectItem value="images">Images</SelectItem>
                  <SelectItem value="code">Code</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-4">
              {currentDeliverables.map((file) => {
                const fileIcon = getFileIcon(file.fileName);
                return (
                  <div 
                    key={file.id}
                    className="flex items-center justify-between p-4 bg-fliptech-surface rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex items-center space-x-4">
                      <div className={`w-12 h-12 ${fileIcon.bg} rounded-lg flex items-center justify-center`}>
                        <i className={`${fileIcon.icon} ${fileIcon.color} text-xl`}></i>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-gray-900 truncate">{file.fileName}</p>
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <span>{formatFileSize(file.fileSize)}</span>
                          <span>•</span>
                          <span>Updated {formatTime(file.createdAt)}</span>
                          <span>•</span>
                          <span>By {file.uploadedBy}</span>
                        </div>
                        <p className="text-sm text-gray-600 mt-1">{file.description}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      {getStatusBadge(file.status)}
                      <Button variant="ghost" size="sm" className="text-fliptech-green hover:text-fliptech-green-dark hover:bg-green-50">
                        <i className="fas fa-download"></i>
                      </Button>
                      <Button variant="ghost" size="sm" className="text-gray-400 hover:text-gray-600 hover:bg-gray-50">
                        <i className="fas fa-external-link-alt"></i>
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Sidebar */}
      <div className="lg:col-span-1">
        {/* Version History */}
        <Card className="mb-6">
          <CardContent className="p-4">
            <h3 className="font-semibold text-gray-900 mb-3">Recent Updates</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-fliptech-green rounded-full mt-2 flex-shrink-0"></div>
                <div className="text-sm">
                  <p className="text-gray-900 font-medium">Requirements v2.1 uploaded</p>
                  <p className="text-gray-500">2 hours ago</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2 flex-shrink-0"></div>
                <div className="text-sm">
                  <p className="text-gray-900 font-medium">Wireframes shared</p>
                  <p className="text-gray-500">30 minutes ago</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                <div className="text-sm">
                  <p className="text-gray-900 font-medium">Architecture approved</p>
                  <p className="text-gray-500">Yesterday</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Demo Links */}
        <Card>
          <CardContent className="p-4">
            <h3 className="font-semibold text-gray-900 mb-3">Live Demos</h3>
            <div className="space-y-3">
              <div className="p-3 bg-fliptech-surface rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-gray-900">Staging Site</h4>
                  <Badge variant="secondary">Coming Soon</Badge>
                </div>
                <p className="text-sm text-gray-500">Preview your application as it's built</p>
              </div>
              
              <div className="p-3 bg-fliptech-surface rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-gray-900">Interactive Prototype</h4>
                  <Badge className="bg-fliptech-green">Live</Badge>
                </div>
                <p className="text-sm text-gray-500 mb-2">Test user flows and interactions</p>
                <Button variant="link" className="text-fliptech-green hover:text-fliptech-green-dark p-0">
                  <i className="fas fa-external-link-alt mr-1"></i>Open Prototype
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
