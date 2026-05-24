import { Link, useRouterState } from "@tanstack/react-router";
import { LayoutDashboard, GitBranch, Building2, Leaf, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { to: "/", label: "Dashboard Executivo", icon: LayoutDashboard },
  { to: "/fluxo", label: "Linha do Tempo", icon: GitBranch },
  { to: "/setores", label: "Painel de Setores", icon: Building2 },
  { to: "/ods8", label: "Relatório ODS 8", icon: Leaf },
] as const;

export function AppSidebar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <aside className="hidden lg:flex w-64 shrink-0 flex-col border-r border-sidebar-border bg-sidebar">
      <div className="flex h-16 items-center gap-2.5 px-6 border-b border-sidebar-border">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy text-navy-foreground">
          <Zap className="h-5 w-5" strokeWidth={2.5} />
        </div>
        <div className="flex flex-col leading-tight">
          <span className="text-[15px] font-semibold text-navy">GisaFlow</span>
          <span className="text-[10px] uppercase tracking-wider text-muted-foreground">Energia · Eficiência</span>
        </div>
      </div>

      <nav className="flex-1 px-3 py-5 space-y-0.5">
        <p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
          Navegação
        </p>
        {items.map((item) => {
          const active = pathname === item.to;
          return (
            <Link
              key={item.to}
              to={item.to}
              className={cn(
                "group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "bg-navy text-navy-foreground shadow-sm"
                  : "text-sidebar-foreground hover:bg-sidebar-accent",
              )}
            >
              <item.icon className={cn("h-4 w-4", active ? "" : "text-muted-foreground group-hover:text-navy")} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="m-3 rounded-xl border border-sidebar-border bg-gradient-to-br from-secondary to-background p-4">
        <div className="flex items-center gap-2 mb-2">
          <div className="h-2 w-2 rounded-full bg-critical animate-pulse" />
          <span className="text-[11px] font-semibold uppercase tracking-wider text-critical">3 gargalos críticos</span>
        </div>
        <p className="text-xs text-muted-foreground leading-relaxed">
          Suprimentos retém 12 processos há mais de 5 dias.
        </p>
      </div>
    </aside>
  );
}
