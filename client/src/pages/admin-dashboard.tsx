import { useEffect } from "react";
import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { SidebarProvider } from "@/components/ui/sidebar";
import { AdminSidebar } from "@/components/admin-sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Building2, Eye, TrendingUp, CheckCircle } from "lucide-react";
import type { Property } from "@shared/schema";
import { ThemeToggle } from "@/components/theme-toggle";

export default function AdminDashboardPage() {
  const [, setLocation] = useLocation();

  useEffect(() => {
    const isAdmin = localStorage.getItem("isAdmin");
    const sessionId = localStorage.getItem("sessionId");
    if (!isAdmin || !sessionId) {
      localStorage.removeItem("isAdmin");
      localStorage.removeItem("sessionId");
      setLocation("/admin/login");
    }
  }, [setLocation]);

  const { data: properties = [] } = useQuery<Property[]>({
    queryKey: ['/api/properties'],
  });

  const stats = {
    total: properties.length,
    available: properties.filter(p => p.status === 'available').length,
    sold: properties.filter(p => p.status === 'sold').length,
    featured: properties.filter(p => p.featured).length,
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
            <h1 className="text-2xl font-bold">Dashboard</h1>
            <ThemeToggle />
          </header>
          <main className="flex-1 overflow-auto p-6">
            <div className="max-w-7xl mx-auto space-y-8">
              <div>
                <h2 className="text-3xl font-bold mb-2">Bem-vindo ao Painel Administrativo</h2>
                <p className="text-muted-foreground">
                  Gerencie seus imóveis e acompanhe suas estatísticas
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">
                      Total de Imóveis
                    </CardTitle>
                    <Building2 className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold" data-testid="stat-total">
                      {stats.total}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Todos os imóveis cadastrados
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">
                      Disponíveis
                    </CardTitle>
                    <Eye className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-primary" data-testid="stat-available">
                      {stats.available}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Imóveis ativos para venda
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">
                      Vendidos
                    </CardTitle>
                    <CheckCircle className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold" data-testid="stat-sold">
                      {stats.sold}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Imóveis já vendidos
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">
                      Em Destaque
                    </CardTitle>
                    <TrendingUp className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold" data-testid="stat-featured">
                      {stats.featured}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Imóveis destacados
                    </p>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Ações Rápidas</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="text-sm text-muted-foreground">
                    • Para adicionar um novo imóvel, clique em "Novo Imóvel" no menu lateral
                  </p>
                  <p className="text-sm text-muted-foreground">
                    • Para gerenciar imóveis existentes, vá para "Imóveis"
                  </p>
                  <p className="text-sm text-muted-foreground">
                    • Marque imóveis como "Vendido" quando forem comercializados
                  </p>
                </CardContent>
              </Card>
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
