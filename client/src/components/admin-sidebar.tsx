import { Link, useLocation } from "wouter";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Building2, Home, PlusCircle, LogOut, LayoutDashboard } from "lucide-react";
import { Button } from "@/components/ui/button";

const menuItems = [
  {
    title: "Dashboard",
    url: "/admin/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Imóveis",
    url: "/admin/properties",
    icon: Home,
  },
  {
    title: "Novo Imóvel",
    url: "/admin/properties/new",
    icon: PlusCircle,
  },
];

export function AdminSidebar() {
  const [location, setLocation] = useLocation();

  const handleLogout = async () => {
    const sessionId = localStorage.getItem("sessionId");
    
    if (sessionId) {
      try {
        await fetch('/api/admin/logout', {
          method: 'POST',
          headers: { 'X-Session-Id': sessionId },
        });
      } catch (error) {
        // Continue with logout even if API call fails
      }
    }
    
    localStorage.removeItem("isAdmin");
    localStorage.removeItem("sessionId");
    setLocation("/admin/login");
  };

  return (
    <Sidebar>
      <SidebarHeader className="p-6">
        <div className="flex items-center gap-2">
          <Building2 className="h-6 w-6 text-primary" />
          <span className="text-lg font-bold">Admin Panel</span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Menu</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <Link href={item.url}>
                    {(props) => (
                      <SidebarMenuButton
                        {...props}
                        isActive={location === item.url}
                        data-testid={`link-${item.title.toLowerCase().replace(' ', '-')}`}
                      >
                        <item.icon />
                        <span>{item.title}</span>
                      </SidebarMenuButton>
                    )}
                  </Link>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="p-4">
        <Button
          variant="ghost"
          className="w-full justify-start"
          onClick={handleLogout}
          data-testid="button-logout"
        >
          <LogOut className="h-4 w-4 mr-2" />
          Sair
        </Button>
      </SidebarFooter>
    </Sidebar>
  );
}
