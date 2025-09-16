'use client';

import { useState, useTransition } from 'react';
import { suggestHashtags, type SuggestHashtagsOutput } from '@/ai/flows/ai-hashtag-suggestion';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Loader2, Wand2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

export function HashtagSuggester() {
  const [description, setDescription] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [selectedHashtags, setSelectedHashtags] = useState<string[]>([]);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleSuggestHashtags = () => {
    if (!description.trim()) {
      toast({
        title: 'Description is empty',
        description: 'Please write a description for your video first.',
        variant: 'destructive',
      });
      return;
    }
    startTransition(async () => {
      const result = await suggestHashtags({ videoDescription: description });
      if (result && result.suggestedHashtags) {
        setSuggestions(result.suggestedHashtags);
      } else {
        toast({
          title: 'Error',
          description: 'Could not generate hashtag suggestions. Please try again.',
          variant: 'destructive',
        });
      }
    });
  };

  const toggleHashtag = (hashtag: string) => {
    setSelectedHashtags((prev) =>
      prev.includes(hashtag) ? prev.filter((h) => h !== hashtag) : [...prev, hashtag]
    );
  };

  const handlePost = () => {
    toast({
        title: 'Video Posted!',
        description: 'Your video is now live on QuikVid.',
    })
  }

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="description">Video Description</Label>
        <Textarea
          id="description"
          placeholder="Describe your video, add a caption..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="min-h-[100px]"
        />
      </div>

      <div>
        <Button onClick={handleSuggestHashtags} disabled={isPending}>
          {isPending ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Wand2 className="mr-2 h-4 w-4" />
          )}
          Suggest Hashtags with AI
        </Button>
      </div>

      {isPending && (
         <div className="flex items-center space-x-2 text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Generating awesome hashtags...</span>
         </div>
      )}

      {suggestions.length > 0 && (
        <div className="space-y-2">
          <Label>AI Suggestions (tap to select)</Label>
          <div className="flex flex-wrap gap-2">
            {suggestions.map((hashtag) => (
              <Badge
                key={hashtag}
                variant={selectedHashtags.includes(hashtag) ? 'default' : 'secondary'}
                onClick={() => toggleHashtag(hashtag)}
                className={cn('cursor-pointer transition-all', selectedHashtags.includes(hashtag) ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground')}
              >
                #{hashtag}
              </Badge>
            ))}
          </div>
        </div>
      )}

      {selectedHashtags.length > 0 && (
        <div className="space-y-2 rounded-lg border bg-card p-4">
          <Label>Selected Hashtags</Label>
          <p className="text-sm text-muted-foreground">
            {selectedHashtags.map(h => `#${h}`).join(' ')}
          </p>
        </div>
      )}
      
      <Button size="lg" className="w-full bg-primary hover:bg-primary/90" onClick={handlePost}>
        Post Video
      </Button>
    </div>
  );
}
