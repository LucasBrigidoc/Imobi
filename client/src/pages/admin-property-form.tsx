import { useEffect } from "react";
import { useLocation, useParams } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { SidebarProvider } from "@/components/ui/sidebar";
import { AdminSidebar } from "@/components/admin-sidebar";
import { PropertyForm } from "@/components/property-form";
import type { InsertProperty, Property } from "@shared/schema";
import { ThemeToggle } from "@/components/theme-toggle";
import { useToast } from "@/hooks/use-toast";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { Card } from "@/components/ui/card";

export default function AdminPropertyFormPage() {
  const [, setLocation] = useLocation();
  const { id } = useParams();
  const { toast } = useToast();
  const isEdit = !!id;

  useEffect(() => {
    const isAdmin = localStorage.getItem("isAdmin");
    const sessionId = localStorage.getItem("sessionId");
    if (!isAdmin || !sessionId) {
      localStorage.removeItem("isAdmin");
      localStorage.removeItem("sessionId");
      setLocation("/admin/login");
    }
  }, [setLocation]);

  const { data: property } = useQuery<Property>({
    queryKey: ['/api/properties', id],
    enabled: isEdit,
  });

  const createMutation = useMutation({
    mutationFn: async (data: InsertProperty) => {
      return await apiRequest('POST', '/api/properties', data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/properties'] });
      toast({
        title: "Imóvel criado",
        description: "O imóvel foi criado com sucesso",
      });
      setLocation("/admin/properties");
    },
    onError: () => {
      toast({
        variant: "destructive",
        title: "Erro",
        description: "Não foi possível criar o imóvel",
      });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async (data: InsertProperty) => {
      return await apiRequest('PUT', `/api/properties/${id}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/properties'] });
      queryClient.invalidateQueries({ queryKey: ['/api/properties', id] });
      toast({
        title: "Imóvel atualizado",
        description: "O imóvel foi atualizado com sucesso",
      });
      setLocation("/admin/properties");
    },
    onError: () => {
      toast({
        variant: "destructive",
        title: "Erro",
        description: "Não foi possível atualizar o imóvel",
      });
    },
  });

  const handleSubmit = (data: InsertProperty) => {
    if (isEdit) {
      updateMutation.mutate(data);
    } else {
      createMutation.mutate(data);
    }
  };

  const style = {
    "--sidebar-width": "16rem",
    "--sidebar-width-icon": "3rem",
  };

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AdminSidebar />
        <div className="flex flex-col flex-1 overflow-hidden">
          <header className="flex items-center justify-between p-4 border-b bg-background">
            <h1 className="text-2xl font-bold">
              {isEdit ? 'Editar Imóvel' : 'Novo Imóvel'}
            </h1>
            <ThemeToggle />
          </header>
          <main className="flex-1 overflow-auto p-6">
            <div className="max-w-3xl mx-auto">
              <Card className="p-6">
                <PropertyForm
                  onSubmit={handleSubmit}
                  defaultValues={property}
                  isSubmitting={createMutation.isPending || updateMutation.isPending}
                />
              </Card>
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
