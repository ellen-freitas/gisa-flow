import { Bell, Search, Plus, User, AlertTriangle, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

const gargalos = [
  {
    setor: "Suprimentos",
    descricao: "12 processos retidos há mais de 5 dias",
    tempo: "5d+",
    nivel: "critico",
  },
  {
    setor: "Operações",
    descricao: "Pico de demanda — 95% da capacidade",
    tempo: "2d",
    nivel: "atencao",
  },
  {
    setor: "Engenharia",
    descricao: "3 laudos técnicos aguardando aprovação",
    tempo: "1d",
    nivel: "atencao",
  },
  {
    setor: "Suprimentos → Comercial",
    descricao: "Cotações sem retorno do fornecedor",
    tempo: "4d",
    nivel: "critico",
  },
  {
    setor: "Jurídico",
    descricao: "Contrato de manutenção em revisão",
    tempo: "3d",
    nivel: "atencao",
  },
];

export function TopBar() {
  const criticos = gargalos.filter((g) => g.nivel === "critico").length;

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

      <Popover>
        <PopoverTrigger asChild>
          <button className="relative inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card hover:bg-accent transition">
            <Bell className="h-4 w-4 text-navy" />
            <Badge className="absolute -top-1 -right-1 h-4 min-w-4 px-1 text-[10px] bg-critical text-critical-foreground border-2 border-background">
              {gargalos.length}
            </Badge>
          </button>
        </PopoverTrigger>
        <PopoverContent align="end" className="w-96 p-0">
          <div className="flex items-center justify-between px-4 py-3 border-b border-border">
            <div>
              <p className="text-sm font-semibold text-navy">Maiores gargalos</p>
              <p className="text-[11px] text-muted-foreground">
                {criticos} críticos · {gargalos.length - criticos} em atenção
              </p>
            </div>
            <Badge className="bg-critical-soft text-critical border-critical/20">
              Tempo real
            </Badge>
          </div>
          <ul className="max-h-96 overflow-auto divide-y divide-border">
            {gargalos.map((g, i) => {
              const isCrit = g.nivel === "critico";
              return (
                <li
                  key={i}
                  className="flex items-start gap-3 px-4 py-3 hover:bg-secondary/50 transition cursor-pointer"
                >
                  <div
                    className={
                      "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg " +
                      (isCrit
                        ? "bg-critical-soft text-critical"
                        : "bg-warning/15 text-[oklch(0.55_0.15_75)]")
                    }
                  >
                    <AlertTriangle className="h-4 w-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-medium text-navy truncate">
                        {g.setor}
                      </p>
                      <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground shrink-0">
                        <Clock className="h-3 w-3" />
                        {g.tempo}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {g.descricao}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </PopoverContent>
      </Popover>

      <div className="flex items-center gap-3 pl-3 border-l border-border">
        <Avatar className="h-9 w-9">
          <AvatarFallback className="bg-navy text-navy-foreground">
            <User className="h-4 w-4" />
          </AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}
