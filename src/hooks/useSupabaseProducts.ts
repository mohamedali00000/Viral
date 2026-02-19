import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export interface SupabaseProduct {
  id: string;
  name: string;
  description: string | null;
  price: number;
  category: string;
  image_url: string | null;
  created_at: string;
  updated_at: string;
}

const fetchProducts = async (): Promise<SupabaseProduct[]> => {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data ?? [];
};

export const useSupabaseProducts = () => {
  return useQuery({
    queryKey: ["supabase-products"],
    queryFn: fetchProducts,
  });
};
