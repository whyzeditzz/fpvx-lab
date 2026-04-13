import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { supabase } from "@/integrations/supabase/client";

type AdminContextType = {
  isAdmin: boolean;
  loading: boolean;
};

const AdminContext = createContext<AdminContextType>({ isAdmin: false, loading: true });

export const useAdmin = () => useContext(AdminContext);

export const AdminProvider = ({ children }: { children: ReactNode }) => {
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAdmin = async () => {
      try {
        const { data, error } = await supabase.functions.invoke("admin-tools", {
          headers: { "Content-Type": "application/json" },
          body: {},
          method: "GET",
        });
        // The function returns isAdmin when hitting check-admin path
        // Since we can't control path with invoke, we use a GET to the base
        // Actually, let's use fetch directly for the check-admin path
      } catch {
        // ignore
      }
      setLoading(false);
    };

    // Use direct fetch for the check-admin sub-path
    const checkAdminDirect = async () => {
      try {
        const projectId = import.meta.env.VITE_SUPABASE_URL?.replace("https://", "").replace(".supabase.co", "");
        const res = await fetch(
          `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/admin-tools/check-admin`,
          {
            headers: {
              "apikey": import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
              "Content-Type": "application/json",
            },
          }
        );
        const json = await res.json();
        setIsAdmin(json.isAdmin === true);
      } catch {
        setIsAdmin(false);
      }
      setLoading(false);
    };

    checkAdminDirect();
  }, []);

  return (
    <AdminContext.Provider value={{ isAdmin, loading }}>
      {children}
    </AdminContext.Provider>
  );
};
