import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import { type InsertPresentation, type Presentation } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";

// Fetch all presentations
export function usePresentations() {
  return useQuery({
    queryKey: [api.presentations.list.path],
    queryFn: async () => {
      const res = await fetch(api.presentations.list.path);
      if (!res.ok) throw new Error("Failed to fetch presentations");
      return api.presentations.list.responses[200].parse(await res.json());
    },
    // Poll every 2 seconds if there are items that are pending or generating
    refetchInterval: (query) => {
      const data = query.state.data as Presentation[] | undefined;
      if (!data) return false;
      const hasActive = data.some((p) => ["pending", "generating"].includes(p.status));
      return hasActive ? 2000 : false;
    },
  });
}

// Get a single presentation
export function usePresentation(id: number) {
  return useQuery({
    queryKey: [api.presentations.get.path, id],
    queryFn: async () => {
      const url = buildUrl(api.presentations.get.path, { id });
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch presentation");
      return api.presentations.get.responses[200].parse(await res.json());
    },
  });
}

// Extended type for creation with attachment
type CreatePresentationInput = InsertPresentation & { attachmentPath?: string };

// Create a new presentation request
export function useCreatePresentation() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation<Presentation, Error, CreatePresentationInput>({
    mutationFn: async (data: CreatePresentationInput): Promise<Presentation> => {
      const res = await fetch(api.presentations.create.path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      
      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || "Failed to create presentation");
      }
      
      return api.presentations.create.responses[201].parse(await res.json()) as Presentation;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.presentations.list.path] });
      toast({
        title: "Request Received",
        description: "Your presentation is being queued for generation.",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}

// Delete a presentation
export function useDeletePresentation() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (id: number) => {
      const url = buildUrl(api.presentations.delete.path, { id });
      const res = await fetch(url, { method: "DELETE" });
      
      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || "Failed to delete presentation");
      }
      
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.presentations.list.path] });
      toast({
        title: "Deleted",
        description: "Presentation has been removed.",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}
