import { Bell, Search, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

export function TopBar() {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-border bg-background/85 backdrop-blur px-6">
      <div className="relative flex-1 max-w-xl">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Buscar processos, setores, responsáveis…"
          className="pl-9 h-10 bg-surface border-border focus-visible:ring-1 focus-visible:ring-ring"
        />
      </div>

      <Button className="hidden md:inline-flex h-10 gap-2 bg-critical hover:bg-critical/90 text-critical-foreground shadow-sm">
        <Plus className="h-4 w-4" />
        Iniciar Novo Fluxo
      </Button>

      <button className="relative inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card hover:bg-accent transition">
        <Bell className="h-4 w-4 text-navy" />
        <Badge className="absolute -top-1 -right-1 h-4 min-w-4 px-1 text-[10px] bg-critical text-critical-foreground border-2 border-background">
          5
        </Badge>
      </button>

      <div className="flex items-center gap-3 pl-3 border-l border-border">
        <Avatar className="h-9 w-9">
          <AvatarFallback className="bg-navy text-navy-foreground text-xs font-semibold">RC</AvatarFallback>
        </Avatar>
        <div className="hidden md:block leading-tight">
          <p className="text-sm font-medium text-foreground">Renata Costa</p>
          <p className="text-[11px] text-muted-foreground">Diretora de Operações</p>
        </div>
      </div>
    </header>
  );
}
