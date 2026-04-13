import { useState } from "react";
import { Download, Star, Trash2, Plus, Edit2, X, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { useAdmin } from "@/contexts/AdminContext";
import { supabase } from "@/integrations/supabase/client";
import { adminApi } from "@/lib/adminApi";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type Executor = {
  id: string;
  name: string;
  version: string;
  status: string;
  featured: boolean;
  description: string;
  tags: string[];
};

const ExecutorsSection = () => {
  const { toast } = useToast();
  const { isAdmin } = useAdmin();
  const queryClient = useQueryClient();
  const [downloading, setDownloading] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: "",
    version: "v1.0.0",
    status: "Working",
    featured: false,
    description: "",
    tags: "",
  });

  const { data: executors = [], isLoading } = useQuery({
    queryKey: ["executors"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("executors")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data as Executor[];
    },
  });

  const handleDownload = (name: string) => {
    setDownloading(name);
    setTimeout(() => {
      setDownloading(null);
      toast({ title: "Download Started", description: `${name} is being downloaded.` });
    }, 1500);
  };

  const resetForm = () => {
    setForm({ name: "", version: "v1.0.0", status: "Working", featured: false, description: "", tags: "" });
    setShowForm(false);
    setEditingId(null);
  };

  const handleSubmit = async () => {
    try {
      const payload = {
        name: form.name,
        version: form.version,
        status: form.status,
        featured: form.featured,
        description: form.description,
        tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean),
      };

      if (editingId) {
        await adminApi.updateExecutor(editingId, payload);
        toast({ title: "Updated", description: `${form.name} updated.` });
      } else {
        await adminApi.createExecutor(payload);
        toast({ title: "Created", description: `${form.name} added.` });
      }
      queryClient.invalidateQueries({ queryKey: ["executors"] });
      resetForm();
    } catch (err: any) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    }
  };

  const handleDelete = async (exec: Executor) => {
    if (!confirm(`Delete ${exec.name}?`)) return;
    try {
      await adminApi.deleteExecutor(exec.id);
      toast({ title: "Deleted", description: `${exec.name} removed.` });
      queryClient.invalidateQueries({ queryKey: ["executors"] });
    } catch (err: any) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    }
  };

  const startEdit = (exec: Executor) => {
    setForm({
      name: exec.name,
      version: exec.version,
      status: exec.status,
      featured: exec.featured,
      description: exec.description,
      tags: exec.tags.join(", "),
    });
    setEditingId(exec.id);
    setShowForm(true);
  };

  return (
    <section id="executors" className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-4">
          <span className="text-sm font-medium text-primary">Executors</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Premium Executors</h2>
        <p className="text-muted-foreground text-center max-w-xl mx-auto mb-12">
          Choose from our selection of verified, high-performance executors
        </p>

        {isAdmin && (
          <div className="max-w-4xl mx-auto mb-8">
            {!showForm ? (
              <Button onClick={() => setShowForm(true)} className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2">
                <Plus className="h-4 w-4" /> Add Executor
              </Button>
            ) : (
              <div className="rounded-xl border border-primary/30 bg-card p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">{editingId ? "Edit Executor" : "New Executor"}</h3>
                  <button onClick={resetForm}><X className="h-5 w-5 text-muted-foreground" /></button>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <Input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="bg-secondary border-border" />
                  <Input placeholder="Version (e.g. v1.0.0)" value={form.version} onChange={(e) => setForm({ ...form, version: e.target.value })} className="bg-secondary border-border" />
                  <select
                    value={form.status}
                    onChange={(e) => setForm({ ...form, status: e.target.value })}
                    className="h-10 rounded-md border border-border bg-secondary px-3 text-sm text-foreground"
                  >
                    <option value="Working">Working</option>
                    <option value="Updating">Updating</option>
                    <option value="Patched">Patched</option>
                  </select>
                  <label className="flex items-center gap-2 text-sm text-muted-foreground">
                    <input
                      type="checkbox"
                      checked={form.featured}
                      onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                      className="accent-primary"
                    />
                    Featured
                  </label>
                </div>
                <Textarea placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="bg-secondary border-border" />
                <Input placeholder="Tags (comma-separated)" value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} className="bg-secondary border-border" />
                <Button onClick={handleSubmit} className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2">
                  <Check className="h-4 w-4" /> {editingId ? "Update" : "Create"}
                </Button>
              </div>
            )}
          </div>
        )}

        {isLoading ? (
          <div className="text-center text-muted-foreground py-12">Loading executors...</div>
        ) : executors.length === 0 ? (
          <div className="text-center text-muted-foreground py-12">No executors yet.{isAdmin && " Add one above!"}</div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {executors.map((exec) => (
              <div
                key={exec.id}
                className={`rounded-xl border bg-card p-6 card-hover relative ${
                  exec.featured ? "border-primary/40 glow-border" : "border-border"
                }`}
              >
                {exec.featured && (
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-primary/10 text-primary border-primary/20 text-xs gap-1">
                      <Star className="h-3 w-3" /> Featured
                    </Badge>
                  </div>
                )}

                {isAdmin && (
                  <div className="absolute top-4 right-4 flex gap-2" style={exec.featured ? { right: "6rem" } : {}}>
                    <button onClick={() => startEdit(exec)} className="text-muted-foreground hover:text-foreground">
                      <Edit2 className="h-4 w-4" />
                    </button>
                    <button onClick={() => handleDelete(exec)} className="text-muted-foreground hover:text-destructive">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                )}

                <h3 className="text-xl font-bold mb-1">{exec.name}</h3>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-mono text-muted-foreground">{exec.version}</span>
                  <Badge
                    className={`text-xs ${
                      exec.status === "Working"
                        ? "bg-primary/10 text-primary border-primary/20"
                        : "bg-yellow-500/10 text-yellow-400 border-yellow-500/20"
                    }`}
                  >
                    {exec.status}
                  </Badge>
                </div>

                <p className="text-sm text-muted-foreground mb-4">{exec.description}</p>

                <div className="flex flex-wrap gap-2 mb-5">
                  {exec.tags.map((tag) => (
                    <span key={tag} className="text-xs rounded-md bg-secondary px-2 py-1 text-muted-foreground">
                      {tag}
                    </span>
                  ))}
                </div>

                <Button
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 gap-2 font-semibold"
                  disabled={exec.status === "Updating" || downloading === exec.name}
                  onClick={() => handleDownload(exec.name)}
                >
                  <Download className="h-4 w-4" />
                  {downloading === exec.name ? "Downloading..." : exec.status === "Updating" ? "Updating..." : "Download"}
                </Button>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default ExecutorsSection;
