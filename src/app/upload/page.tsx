import { HashtagSuggester } from './hashtag-suggester';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileUp } from 'lucide-react';

export default function UploadPage() {
  return (
    <div className="container mx-auto max-w-2xl px-4 py-8">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-bold">Upload Video</CardTitle>
          <CardDescription>Share your new video with the QuikVid community.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex aspect-video w-full flex-col items-center justify-center rounded-lg border-2 border-dashed border-border bg-muted/20">
            <FileUp className="h-12 w-12 text-muted-foreground" />
            <p className="mt-2 text-sm text-muted-foreground">
              Tap to upload a video
            </p>
            <Button variant="outline" className="mt-4">
              Select from gallery
            </Button>
          </div>
          
          <HashtagSuggester />

        </CardContent>
      </Card>
    </div>
  );
}
