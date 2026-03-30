import { Card, CardContent } from '@/components/ui/card';
import { FileText, Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function CircleFilesSection() {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Files</h3>
        <Button variant="outline" size="sm">
          <Upload className="w-4 h-4 mr-2" />
          Upload
        </Button>
      </div>
      
      <Card className="glass-card">
        <CardContent className="pt-6">
          <div className="text-center py-8">
            <FileText className="w-12 h-12 mx-auto text-muted-foreground mb-3" />
            <p className="text-muted-foreground">No files uploaded yet</p>
            <p className="text-sm text-muted-foreground mt-1">
              (UI-only placeholder - file upload not implemented)
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
