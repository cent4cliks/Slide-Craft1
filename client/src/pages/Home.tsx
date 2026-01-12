import { useState, useEffect } from "react";
import { useCreatePresentation, usePresentations, useDeletePresentation } from "@/hooks/use-presentations";
import { Header } from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Loader2, Download, AlertCircle, File, Sparkles, Clock, CheckCircle2, Trash2, RefreshCw } from "lucide-react";
import { format, formatDistanceToNow } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";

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

export default function Home() {
  const [topic, setTopic] = useState("");
  const [deletingId, setDeletingId] = useState<number | null>(null);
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
        onSuccess: () => setTopic(""),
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
    <div className="min-h-screen bg-gray-50/50 flex flex-col font-sans">
      <Header />
      
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        {/* Hero Section */}
        <section className="mb-16 text-center max-w-3xl mx-auto space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold font-display text-primary tracking-tight">
              Create Professional Decks <br />
              <span className="text-blue-600/80">in Seconds, Not Hours</span>
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Enter a topic and let our AI consultant research, structure, and generate 
              a production-ready PowerPoint presentation for you.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.4 }}
          >
            <Card className="border-border/50 shadow-xl shadow-blue-900/5 overflow-hidden backdrop-blur-sm bg-white/90">
              <CardContent className="p-2 sm:p-3">
                <form onSubmit={handleSubmit} className="flex gap-2">
                  <Input
                    placeholder="e.g. Market analysis of electric vehicles in Europe for 2025"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="flex-1 border-0 shadow-none focus-visible:ring-0 bg-transparent text-base h-12"
                    disabled={isCreating}
                  />
                  <Button 
                    type="submit" 
                    disabled={isCreating || !topic.trim()}
                    size="lg"
                    className="px-8 font-semibold shrink-0"
                  >
                    {isCreating ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Analyzing...
                      </>
                    ) : (
                      <>
                        <Sparkles className="mr-2 h-4 w-4" />
                        Generate Deck
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </section>

        {/* Recent Presentations List */}
        <section>
          <div className="flex items-center justify-between mb-6 gap-2">
            <h3 className="text-xl font-bold text-gray-900 font-display">Recent Presentations</h3>
            <Button
              variant="outline"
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
            <div className="flex justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-primary/30" />
            </div>
          ) : presentations?.length === 0 ? (
            <Card className="bg-white/50 border-dashed py-12 text-center">
              <CardContent>
                <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                  <File className="w-8 h-8 text-muted-foreground" />
                </div>
                <h4 className="text-lg font-semibold text-foreground">No presentations yet</h4>
                <p className="text-muted-foreground mt-1">
                  Start by entering a topic above to generate your first deck.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4">
              <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="text-xs text-muted-foreground uppercase bg-gray-50/50 font-medium">
                      <tr>
                        <th className="px-6 py-4">Topic</th>
                        <th className="px-6 py-4">Created</th>
                        <th className="px-6 py-4">Status</th>
                        <th className="px-6 py-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      <AnimatePresence initial={false}>
                        {presentations?.map((presentation) => (
                          <motion.tr
                            key={presentation.id}
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="bg-white hover:bg-gray-50/50 transition-colors"
                          >
                            <td className="px-6 py-4 font-medium text-gray-900">
                              {presentation.topic}
                            </td>
                            <td className="px-6 py-4 text-muted-foreground">
                              {presentation.createdAt && format(new Date(presentation.createdAt), "MMM d, yyyy • h:mm a")}
                            </td>
                            <td className="px-6 py-4">
                              {getStatusWithTimer(presentation.status, presentation.createdAt)}
                            </td>
                            <td className="px-6 py-4 text-right">
                              <div className="flex items-center justify-end gap-2">
                                {presentation.status === "completed" && presentation.filePath ? (
                                  <a 
                                    href={presentation.filePath} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center"
                                    data-testid={`link-download-${presentation.id}`}
                                  >
                                    <Button variant="outline" size="sm" className="gap-2 h-8">
                                      <Download className="w-3.5 h-3.5" />
                                      Download
                                    </Button>
                                  </a>
                                ) : (
                                  <Button variant="ghost" size="sm" disabled className="h-8 opacity-50">
                                    <Download className="w-3.5 h-3.5 mr-2" />
                                    Not ready
                                  </Button>
                                )}
                                <AlertDialog>
                                  <AlertDialogTrigger asChild>
                                    <Button 
                                      variant="ghost" 
                                      size="icon" 
                                      className="h-8 w-8 text-muted-foreground hover:text-destructive"
                                      data-testid={`button-delete-${presentation.id}`}
                                    >
                                      <Trash2 className="w-4 h-4" />
                                    </Button>
                                  </AlertDialogTrigger>
                                  <AlertDialogContent>
                                    <AlertDialogHeader>
                                      <AlertDialogTitle>Delete Presentation?</AlertDialogTitle>
                                      <AlertDialogDescription>
                                        This will permanently delete "{presentation.topic}" and its associated file. This action cannot be undone.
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
                            </td>
                          </motion.tr>
                        ))}
                      </AnimatePresence>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
