import { useState, useEffect } from "react";
import { useLocation, Link } from "wouter";
import { useCreatePresentation, usePresentations, useDeletePresentation } from "@/hooks/use-presentations";
import { Header } from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Loader2, Download, AlertCircle, File, Sparkles, Clock, CheckCircle2, Trash2, RefreshCw, ArrowRight, Eye } from "lucide-react";
import { format, formatDistanceToNow } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

function ElapsedTimer({ createdAt }: { createdAt: string }) {
  const [elapsed, setElapsed] = useState("");

  useEffect(() => {
    const update = () => {
      setElapsed(formatDistanceToNow(new Date(createdAt), { addSuffix: false }));
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, [createdAt]);

  return <span className="text-xs text-muted-foreground ml-2">({elapsed})</span>;
}

export default function Home() {
  const [topic, setTopic] = useState("");
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [, navigate] = useLocation();
  const { mutate: createPresentation, isPending: isCreating } = useCreatePresentation();
  const { mutate: deletePresentation } = useDeletePresentation();
  const { data: presentations, isLoading: isLoadingList, refetch, isFetching } = usePresentations();

  const handleDelete = (id: number) => {
    setDeletingId(id);
    deletePresentation(id, {
      onSettled: () => setDeletingId(null),
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;
    
    createPresentation(
      { topic },
      {
        onSuccess: (data) => {
          setTopic("");
          navigate(`/presentation/${data.id}`);
        },
      }
    );
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return (
          <Badge variant="success" className="gap-1">
            <CheckCircle2 className="w-3 h-3" />
            Completed
          </Badge>
        );
      case "failed":
        return (
          <Badge variant="destructive" className="gap-1">
            <AlertCircle className="w-3 h-3" />
            Failed
          </Badge>
        );
      case "generating":
        return (
          <Badge variant="info" className="gap-1 animate-pulse">
            <Sparkles className="w-3 h-3" />
            Generating
          </Badge>
        );
      default:
        return (
          <Badge variant="secondary" className="gap-1">
            <Clock className="w-3 h-3" />
            Pending
          </Badge>
        );
    }
  };

  const getStatusWithTimer = (status: string, createdAt: string | Date | null) => {
    const badge = getStatusBadge(status);
    if ((status === "pending" || status === "generating") && createdAt) {
      const dateStr = typeof createdAt === 'string' ? createdAt : createdAt.toISOString();
      return (
        <div className="flex items-center">
          {badge}
          <ElapsedTimer createdAt={dateStr} />
        </div>
      );
    }
    return badge;
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      
      <main className="flex-1 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
        <section className="mb-20 text-center max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <h2 className="text-5xl md:text-6xl font-extrabold tracking-tight text-foreground leading-tight">
              DeckDraft
            </h2>
            <p className="text-xl text-primary font-semibold mt-2">
              Your Quick and Easy Slides Maker
            </p>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto mt-4">
              The ChatGPT of Slides. Enter any topic and get a professional presentation instantly.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.4 }}
            className="mt-10"
          >
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto">
              <Input
                placeholder="Enter any topic..."
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="flex-1 h-14 px-5 text-base bg-[#F2F2F2] border-0 rounded-lg focus-visible:ring-2 focus-visible:ring-primary"
                disabled={isCreating}
                data-testid="input-topic"
              />
              <Button 
                type="submit" 
                disabled={isCreating || !topic.trim()}
                size="lg"
                className="h-14 px-8 text-base font-semibold rounded-full bg-primary hover:bg-primary/90"
                data-testid="button-generate"
              >
                {isCreating ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Creating...
                  </>
                ) : (
                  <>
                    Create Slides
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </>
                )}
              </Button>
            </form>
          </motion.div>
        </section>

        <section>
          <div className="flex items-center justify-between mb-6 gap-2">
            <h3 className="text-xl font-bold text-black">Your Presentations</h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => refetch()}
              disabled={isFetching}
              className="gap-2"
              data-testid="button-refresh"
            >
              <RefreshCw className={`w-4 h-4 ${isFetching ? "animate-spin" : ""}`} />
              Refresh
            </Button>
          </div>

          {isLoadingList ? (
            <div className="flex justify-center py-16">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : presentations?.length === 0 ? (
            <Card className="border-dashed border-2 py-16 text-center bg-transparent">
              <CardContent>
                <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                  <File className="w-8 h-8 text-muted-foreground" />
                </div>
                <h4 className="text-lg font-semibold text-black">No presentations yet</h4>
                <p className="text-muted-foreground mt-1">
                  Enter a topic above to create your first presentation.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-3">
              <AnimatePresence initial={false}>
                {presentations?.map((presentation) => (
                  <motion.div
                    key={presentation.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    data-testid={`card-presentation-${presentation.id}`}
                  >
                    <Card className="hover:shadow-md transition-shadow">
                      <CardContent className="p-4 sm:p-6">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <div className="flex-1 min-w-0">
                            <h4 className="font-semibold text-black truncate">
                              {presentation.topic}
                            </h4>
                            <p className="text-sm text-muted-foreground mt-1">
                              {presentation.createdAt && format(new Date(presentation.createdAt), "MMM d, yyyy 'at' h:mm a")}
                            </p>
                          </div>
                          
                          <div className="flex items-center gap-3 flex-wrap">
                            {getStatusWithTimer(presentation.status, presentation.createdAt)}
                            
                            <div className="flex items-center gap-2">
                              <Link href={`/presentation/${presentation.id}`} data-testid={`link-view-${presentation.id}`}>
                                <Button size="sm" className="gap-2 rounded-full bg-primary text-primary-foreground hover:bg-primary/90">
                                  <Eye className="w-4 h-4" />
                                  View
                                </Button>
                              </Link>
                              {presentation.status === "completed" && presentation.filePath && (
                                <a 
                                  href={presentation.filePath} 
                                  target="_blank" 
                                  rel="noopener noreferrer"
                                  data-testid={`link-download-${presentation.id}`}
                                >
                                  <Button size="sm" variant="outline" className="gap-2 rounded-full">
                                    <Download className="w-4 h-4" />
                                  </Button>
                                </a>
                              )}
                              
                              <AlertDialog>
                                <AlertDialogTrigger asChild>
                                  <Button 
                                    variant="ghost" 
                                    size="icon" 
                                    className="text-muted-foreground hover:text-destructive"
                                    data-testid={`button-delete-${presentation.id}`}
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </Button>
                                </AlertDialogTrigger>
                                <AlertDialogContent>
                                  <AlertDialogHeader>
                                    <AlertDialogTitle>Delete Presentation?</AlertDialogTitle>
                                    <AlertDialogDescription>
                                      This will permanently delete "{presentation.topic}" and its file. This cannot be undone.
                                    </AlertDialogDescription>
                                  </AlertDialogHeader>
                                  <AlertDialogFooter>
                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                    <AlertDialogAction
                                      onClick={() => handleDelete(presentation.id)}
                                      disabled={deletingId === presentation.id}
                                      className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                      data-testid={`button-confirm-delete-${presentation.id}`}
                                    >
                                      {deletingId === presentation.id ? "Deleting..." : "Delete"}
                                    </AlertDialogAction>
                                  </AlertDialogFooter>
                                </AlertDialogContent>
                              </AlertDialog>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
