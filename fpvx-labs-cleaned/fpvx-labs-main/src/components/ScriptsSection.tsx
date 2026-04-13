import { useState } from "react";
import { Download, ArrowRight, Trash2, Plus, Edit2, X, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { useAdmin } from "@/contexts/AdminContext";
import { supabase } from "@/integrations/supabase/client";
import { adminApi } from "@/lib/adminApi";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type Script = {
  id: string;
  name: string;
  category: string;
  description: string;
  compatibility: string;
  tabs: string[];
};

const allTabs = ["Trending", "Popular", "New"];

const ScriptsSection = () => {
  const [activeTab, setActiveTab] = useState("Trending");
  const { toast } = useToast();
  const { isAdmin } = useAdmin();
  const queryClient = useQueryClient();
  const [downloading, setDownloading] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: "",
    category: "Utility",
    description: "",
    compatibility: "Universal",
    tabs: "Trending",
  });

  const { data: scripts = [], isLoading } = useQuery({
    queryKey: ["scripts"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("scripts")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data as Script[];
    },
  });

  const filteredScripts = scripts.filter((s) => s.tabs.includes(activeTab));

  const handleDownload = (name: string) => {
    setDownloading(name);
    setTimeout(() => {
      setDownloading(null);
      toast({ title: "Download Started", description: `${name} script is being downloaded.` });
    }, 1200);
  };

  const resetForm = () => {
    setForm({ name: "", category: "Utility", description: "", compatibility: "Universal", tabs: "Trending" });
    setShowForm(false);
    setEditingId(null);
  };

  const handleSubmit = async () => {
    try {
      const payload = {
        name: form.name,
        category: form.category,
        description: form.description,
        compatibility: form.compatibility,
        tabs: form.tabs.split(",").map((t) => t.trim()).filter(Boolean),
      };

      if (editingId) {
        await adminApi.updateScript(editingId, payload);
        toast({ title: "Updated", description: `${form.name} updated.` });
      } else {
        await adminApi.createScript(payload);
        toast({ title: "Created", description: `${form.name} added.` });
      }
      queryClient.invalidateQueries({ queryKey: ["scripts"] });
      resetForm();
    } catch (err: any) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    }
  };

  const handleDelete = async (script: Script) => {
    if (!confirm(`Delete ${script.name}?`)) return;
    try {
      await adminApi.deleteScript(script.id);
      toast({ title: "Deleted", description: `${script.name} removed.` });
      queryClient.invalidateQueries({ queryKey: ["scripts"] });
    } catch (err: any) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    }
  };

  const startEdit = (script: Script) => {
    setForm({
      name: script.name,
      category: script.category,
      description: script.description,
      compatibility: script.compatibility,
      tabs: script.tabs.join(", "),
    });
    setEditingId(script.id);
    setShowForm(true);
  };

  return (
    <section id="scripts" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-4">
          <span className="text-sm font-medium text-primary">Discovery</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Explore Our Script Library</h2>
        <p className="text-muted-foreground text-center max-w-xl mx-auto mb-8">
          Browse through our curated collection of premium scripts
        </p>

        {isAdmin && (
          <div className="max-w-4xl mx-auto mb-8">
            {!showForm ? (
              <Button onClick={() => setShowForm(true)} className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2">
                <Plus className="h-4 w-4" /> Add Script
              </Button>
            ) : (
              <div className="rounded-xl border border-primary/30 bg-card p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">{editingId ? "Edit Script" : "New Script"}</h3>
                  <button onClick={resetForm}><X className="h-5 w-5 text-muted-foreground" /></button>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <Input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="bg-secondary border-border" />
                  <Input placeholder="Category (e.g. Hub, Utility, Visual)" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="bg-secondary border-border" />
                  <Input placeholder="Compatibility (e.g. Universal)" value={form.compatibility} onChange={(e) => setForm({ ...form, compatibility: e.target.value })} className="bg-secondary border-border" />
                  <Input placeholder="Tabs (comma-separated: Trending, Popular, New)" value={form.tabs} onChange={(e) => setForm({ ...form, tabs: e.target.value })} className="bg-secondary border-border" />
                </div>
                <Textarea placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="bg-secondary border-border" />
                <Button onClick={handleSubmit} className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2">
                  <Check className="h-4 w-4" /> {editingId ? "Update" : "Create"}
                </Button>
              </div>
            )}
          </div>
        )}

        <div className="flex items-center justify-center gap-2 mb-10">
          {allTabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === tab
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {isLoading ? (
          <div className="text-center text-muted-foreground py-12">Loading scripts...</div>
        ) : filteredScripts.length === 0 ? (
          <div className="text-center text-muted-foreground py-12">No scripts in this category.{isAdmin && " Add one above!"}</div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {filteredScripts.map((script) => (
              <div key={script.id} className="rounded-xl border border-border bg-card p-6 card-hover flex flex-col justify-between relative">
                {isAdmin && (
                  <div className="absolute top-4 right-4 flex gap-2">
                    <button onClick={() => startEdit(script)} className="text-muted-foreground hover:text-foreground">
                      <Edit2 className="h-4 w-4" />
                    </button>
                    <button onClick={() => handleDelete(script)} className="text-muted-foreground hover:text-destructive">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                )}
                <div>
                  <div className="flex items-center justify-between mb-3 pr-16">
                    <h3 className="text-lg font-bold">{script.name}</h3>
                    <Badge className="bg-primary/10 text-primary border-primary/20 text-xs">{script.category}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">{script.description}</p>
                  <span className="text-xs rounded-md bg-secondary px-2 py-1 text-muted-foreground">{script.compatibility}</span>
                </div>
                <Button
                  className="w-full mt-5 bg-primary text-primary-foreground hover:bg-primary/90 gap-2 font-semibold"
                  onClick={() => handleDownload(script.name)}
                  disabled={downloading === script.name}
                >
                  <Download className="h-4 w-4" />
                  {downloading === script.name ? "Downloading..." : "Download"}
                </Button>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default ScriptsSection;
