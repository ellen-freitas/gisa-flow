import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Users, AlertTriangle, TrendingUp, Wrench, ShoppingCart, Briefcase, Zap, Filter } from "lucide-react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/setores")({
  head: () => ({ meta: [
    { title: "Painel de Setores · GisaFlow" },
    { name: "description", content: "Acompanhe demandas, capacidade operacional e oportunidades de redistribuição por setor no GisaFlow." },
    { property: "og:title", content: "Painel de Setores · GisaFlow" },
    { property: "og:description", content: "Acompanhe demandas, capacidade operacional e oportunidades de redistribuição por setor no GisaFlow." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: SetoresPage,
});

const setores = [
  { nome: "Engenharia", icon: Wrench, demandas: 142, capacidade: 88, equipe: 24, status: "ok", tempoMedio: "4.2d" },
  { nome: "Operações", icon: Zap, demandas: 198, capacidade: 95, equipe: 38, status: "atencao", tempoMedio: "3.1d" },
  { nome: "Comercial", icon: Briefcase, demandas: 87, capacidade: 64, equipe: 18, status: "ok", tempoMedio: "2.4d" },
  { nome: "Suprimentos", icon: ShoppingCart, demandas: 215, capacidade: 122, equipe: 16, status: "critico", tempoMedio: "7.8d" },
];

const statusMap = {
  ok: { label: "Saudável", color: "text-success", bg: "bg-success/10", border: "border-success/20", bar: "bg-success" },
  atencao: { label: "Atenção", color: "text-[oklch(0.55_0.15_75)]", bg: "bg-warning/15", border: "border-warning/30", bar: "bg-warning" },
  critico: { label: "Sobrecarga", color: "text-critical", bg: "bg-critical-soft", border: "border-critical/20", bar: "bg-critical" },
};

function SetoresPage() {
  return (
    <>
      <PageHeader
        eyebrow="Visão Gerencial"
        title="Painel de Setores"
        description="Distribuição de demandas e capacidade operacional por área. Identifique sobrecargas e redistribua trabalho de forma justa - alinhado à ODS 8."
        actions={<Button variant="outline" className="h-10 gap-2"><Filter className="h-4 w-4" /> Período</Button>}
      />

      {/* Summary banner */}
      <Card className="p-5 mb-6 border-critical/20 bg-critical-soft/50">
        <div className="flex items-center gap-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-critical text-critical-foreground">
            <AlertTriangle className="h-5 w-5" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-navy">1 setor opera acima da capacidade</p>
            <p className="text-xs text-muted-foreground mt-0.5">
              Suprimentos está 22% acima do limite saudável. Sugerimos redistribuir 18 demandas para Operações e Comercial.
            </p>
          </div>

        </div>
      </Card>

      {/* Sector cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        {setores.map((s) => {
          const cfg = statusMap[s.status as keyof typeof statusMap];
          const pct = Math.min(s.capacidade, 130);
          return (
            <Card key={s.nome} className="p-6 border-border">
              <div className="flex items-start justify-between mb-5">
                <div className="flex items-center gap-3">
                  <div className={cn("flex h-11 w-11 items-center justify-center rounded-lg", cfg.bg, cfg.color)}>
                    <s.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-navy">{s.nome}</h3>
                    <p className="text-xs text-muted-foreground">{s.equipe} colaboradores</p>
                  </div>
                </div>
                <Badge className={cn("font-medium border", cfg.bg, cfg.color, cfg.border)}>{cfg.label}</Badge>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-5 pb-5 border-b border-border">
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1">Demandas</p>
                  <p className="text-2xl font-semibold text-navy">{s.demandas}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1">Tempo médio</p>
                  <p className="text-2xl font-semibold text-navy">{s.tempoMedio}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1">Capacidade</p>
                  <p className={cn("text-2xl font-semibold", s.capacidade > 100 ? "text-critical" : "text-navy")}>{s.capacidade}%</p>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-medium text-muted-foreground">Carga operacional</span>
                  {s.capacidade > 100 && (
                    <span className="text-[11px] font-semibold text-critical">+{s.capacidade - 100}% acima do limite</span>
                  )}
                </div>
                <div className="relative h-2.5 rounded-full bg-secondary overflow-hidden">
                  <div className="absolute inset-y-0 left-0 w-[100%] border-r-2 border-dashed border-muted-foreground/30" />
                  <div className={cn("h-full rounded-full transition-all", cfg.bar)} style={{ width: `${(pct / 130) * 100}%` }} />
                </div>
                <div className="flex justify-between text-[10px] text-muted-foreground mt-1.5">
                  <span>0%</span><span>Saudável (100%)</span><span>130%</span>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Redistribution suggestion */}
      <Card className="p-6 border-border">
        <div className="flex items-center gap-2 mb-5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-navy text-navy-foreground">
            <Users className="h-4 w-4" />
          </div>
          <h3 className="text-lg font-semibold text-navy">Sugestões de redistribuição</h3>
          <Badge variant="outline" className="text-[10px] gap-1 ml-2"><TrendingUp className="h-3 w-3 text-success" /> ODS 8</Badge>
        </div>

        <div className="space-y-3">
          {[
            { from: "Suprimentos", to: "Comercial", count: 8, motivo: "Processos de cotação aderentes ao perfil comercial" },
            { from: "Suprimentos", to: "Operações", count: 10, motivo: "Tarefas operacionais de recebimento" },
            { from: "Operações", to: "Engenharia", count: 5, motivo: "Equilibrar carga após pico semanal" },
          ].map((sug, i) => (
            <div key={i} className="flex items-center gap-4 p-4 rounded-lg border border-border bg-surface hover:bg-secondary/50 transition">
              <Badge className="bg-critical-soft text-critical border-critical/20 font-semibold">{sug.count}</Badge>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-navy">
                  <span className="font-semibold">{sug.from}</span>
                  <span className="text-muted-foreground"> → </span>
                  <span className="font-semibold">{sug.to}</span>
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">{sug.motivo}</p>
              </div>
              <Button variant="outline" size="sm" className="h-8">Aplicar</Button>
            </div>
          ))}
        </div>
      </Card>
    </>
  );
}
