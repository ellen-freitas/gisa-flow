import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Filter, Search, AlertTriangle, CheckCircle2, Clock, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/fluxo")({
  head: () => ({ meta: [
    { title: "Linha do Tempo de Processos · GisaFlow" },
    { name: "description", content: "Acompanhe as etapas, os responsáveis e os gargalos de cada processo no GisaFlow." },
    { property: "og:title", content: "Linha do Tempo de Processos · GisaFlow" },
    { property: "og:description", content: "Acompanhe as etapas, os responsáveis e os gargalos de cada processo no GisaFlow." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: FluxoPage,
});

type Status = "ok" | "atencao" | "critico";

const processos = [
  {
    id: "PRC-2041", titulo: "Manutenção preventiva - Subestação Leste",
    setor: "Operações", responsavel: "Carlos Menezes", criticidade: "Alta",
    progresso: 60, status: "critico" as Status, paradoEm: "Suprimentos", diasParado: 6,
    steps: [
      { name: "Solicitação", status: "done" }, { name: "Engenharia", status: "done" },
      { name: "Suprimentos", status: "blocked" }, { name: "Operações", status: "pending" },
      { name: "Validação", status: "pending" }, { name: "Encerramento", status: "pending" },
    ],
  },
  {
    id: "PRC-2039", titulo: "Aquisição de transformadores 138kV",
    setor: "Suprimentos", responsavel: "Aline Furtado", criticidade: "Crítica",
    progresso: 35, status: "critico" as Status, paradoEm: "Jurídico", diasParado: 9,
    steps: [
      { name: "RFP", status: "done" }, { name: "Cotação", status: "done" },
      { name: "Jurídico", status: "blocked" }, { name: "Aprovação", status: "pending" },
      { name: "Compra", status: "pending" }, { name: "Recebimento", status: "pending" },
    ],
  },
  {
    id: "PRC-2032", titulo: "Expansão rede MT - Bairro Industrial",
    setor: "Engenharia", responsavel: "Pedro Vilanova", criticidade: "Média",
    progresso: 78, status: "atencao" as Status, paradoEm: "Comercial", diasParado: 2,
    steps: [
      { name: "Projeto", status: "done" }, { name: "Engenharia", status: "done" },
      { name: "Suprimentos", status: "done" }, { name: "Comercial", status: "blocked" },
      { name: "Execução", status: "pending" }, { name: "Comissionamento", status: "pending" },
    ],
  },
  {
    id: "PRC-2028", titulo: "Auditoria de eficiência energética Q3",
    setor: "Operações", responsavel: "Marina Lopes", criticidade: "Baixa",
    progresso: 92, status: "ok" as Status, paradoEm: "-", diasParado: 0,
    steps: [
      { name: "Coleta", status: "done" }, { name: "Análise", status: "done" },
      { name: "Revisão", status: "done" }, { name: "Relatório", status: "done" },
      { name: "Aprovação", status: "current" }, { name: "Publicação", status: "pending" },
    ],
  },
  {
    id: "PRC-2025", titulo: "Implantação SCADA - Filial Norte",
    setor: "Engenharia", responsavel: "João Beltrão", criticidade: "Alta",
    progresso: 45, status: "atencao" as Status, paradoEm: "Suprimentos", diasParado: 4,
    steps: [
      { name: "Escopo", status: "done" }, { name: "Engenharia", status: "done" },
      { name: "Suprimentos", status: "blocked" }, { name: "Instalação", status: "pending" },
      { name: "Testes", status: "pending" }, { name: "Go-live", status: "pending" },
    ],
  },
];

const criticidadeBadge = (c: string) => {
  if (c === "Crítica") return "bg-critical text-critical-foreground";
  if (c === "Alta") return "bg-critical-soft text-critical border-critical/20";
  if (c === "Média") return "bg-warning/15 text-[oklch(0.5_0.15_75)] border-warning/30";
  return "bg-secondary text-muted-foreground";
};

function FluxoPage() {
  const [selected, setSelected] = useState(processos[0]);

  return (
    <>
      <PageHeader
        eyebrow="Tracking"
        title="Linha do Tempo de Processos"
        description="Rastreabilidade ponta a ponta de cada demanda. Identifique exatamente onde a bola parou e por quanto tempo."
        actions={
          <>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Buscar processo…" className="pl-9 h-10 w-64 bg-card" />
            </div>
            <Button variant="outline" className="gap-2 h-10"><Filter className="h-4 w-4" /> Filtros avançados</Button>
          </>
        }
      />

      {/* Filter chips */}
      <div className="flex flex-wrap gap-2 mb-6">
        {["Todos", "Críticos", "Atraso > 5 dias", "Engenharia", "Suprimentos", "Operações", "Comercial"].map((f, i) => (
          <button
            key={f}
            className={cn(
              "px-3.5 py-1.5 rounded-full text-xs font-medium border transition",
              i === 0 ? "bg-navy text-navy-foreground border-navy" : "bg-card text-muted-foreground border-border hover:border-navy/30 hover:text-navy",
            )}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Table */}
      <Card className="border-border overflow-hidden mb-6">
        <Table>
          <TableHeader>
            <TableRow className="bg-surface hover:bg-surface border-border">
              <TableHead className="text-[11px] uppercase tracking-wider font-semibold text-muted-foreground">ID</TableHead>
              <TableHead className="text-[11px] uppercase tracking-wider font-semibold text-muted-foreground">Processo</TableHead>
              <TableHead className="text-[11px] uppercase tracking-wider font-semibold text-muted-foreground">Setor</TableHead>
              <TableHead className="text-[11px] uppercase tracking-wider font-semibold text-muted-foreground">Responsável</TableHead>
              <TableHead className="text-[11px] uppercase tracking-wider font-semibold text-muted-foreground">Criticidade</TableHead>
              <TableHead className="text-[11px] uppercase tracking-wider font-semibold text-muted-foreground">Parado em</TableHead>
              <TableHead className="text-[11px] uppercase tracking-wider font-semibold text-muted-foreground">Progresso</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {processos.map((p) => (
              <TableRow
                key={p.id}
                onClick={() => setSelected(p)}
                className={cn(
                  "cursor-pointer border-border",
                  selected.id === p.id ? "bg-secondary/60" : "hover:bg-surface",
                )}
              >
                <TableCell className="font-mono text-xs text-muted-foreground">{p.id}</TableCell>
                <TableCell className="font-medium text-foreground">{p.titulo}</TableCell>
                <TableCell className="text-sm text-muted-foreground">{p.setor}</TableCell>
                <TableCell className="text-sm text-muted-foreground">{p.responsavel}</TableCell>
                <TableCell>
                  <Badge className={cn("font-medium border", criticidadeBadge(p.criticidade))}>{p.criticidade}</Badge>
                </TableCell>
                <TableCell>
                  {p.diasParado > 0 ? (
                    <span className="inline-flex items-center gap-1.5 text-sm">
                      <span className="h-1.5 w-1.5 rounded-full bg-critical" />
                      <span className="text-navy font-medium">{p.paradoEm}</span>
                      <span className="text-critical text-xs">· {p.diasParado}d</span>
                    </span>
                  ) : (
                    <span className="text-sm text-success inline-flex items-center gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5" /> Em dia
                    </span>
                  )}
                </TableCell>
                <TableCell className="w-40">
                  <div className="flex items-center gap-2">
                    <div className="h-1.5 flex-1 rounded-full bg-secondary overflow-hidden">
                      <div
                        className={cn("h-full rounded-full", p.status === "critico" ? "bg-critical" : p.status === "atencao" ? "bg-warning" : "bg-success")}
                        style={{ width: `${p.progresso}%` }}
                      />
                    </div>
                    <span className="text-xs font-medium text-muted-foreground w-9 text-right">{p.progresso}%</span>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>

      {/* Stepper detail */}
      <Card className="p-6 border-border">
        <div className="flex items-start justify-between mb-6 gap-4 flex-wrap">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-critical mb-1">Processo selecionado</p>
            <h3 className="text-xl font-semibold text-navy">{selected.titulo}</h3>
            <p className="text-sm text-muted-foreground mt-1">
              <span className="font-mono">{selected.id}</span> · {selected.setor} · Responsável: {selected.responsavel}
            </p>
          </div>
          {selected.diasParado > 0 && (
            <div className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-critical-soft border border-critical/20">
              <AlertTriangle className="h-4 w-4 text-critical" />
              <div>
                <p className="text-xs font-semibold text-critical">Bola parada em {selected.paradoEm}</p>
                <p className="text-[11px] text-critical/80">há {selected.diasParado} dias úteis</p>
              </div>
            </div>
          )}
        </div>

        {/* Stepper */}
        <div className="relative">
          <div className="flex items-start gap-2 overflow-x-auto pb-2">
            {selected.steps.map((step, idx) => {
              const isBlocked = step.status === "blocked";
              const isDone = step.status === "done";
              const isCurrent = step.status === "current";
              return (
                <div key={step.name} className="flex items-start gap-2 flex-1 min-w-[140px]">
                  <div className="flex flex-col items-center flex-1">
                    <div
                      className={cn(
                        "flex h-11 w-11 items-center justify-center rounded-full border-2 font-semibold text-sm shrink-0 transition",
                        isBlocked && "bg-critical border-critical text-critical-foreground shadow-lg shadow-critical/30 animate-pulse",
                        isDone && "bg-navy border-navy text-navy-foreground",
                        isCurrent && "bg-card border-navy text-navy ring-4 ring-navy/10",
                        step.status === "pending" && "bg-card border-border text-muted-foreground",
                      )}
                    >
                      {isDone ? <CheckCircle2 className="h-5 w-5" /> : isBlocked ? <AlertTriangle className="h-5 w-5" /> : isCurrent ? <Clock className="h-5 w-5" /> : idx + 1}
                    </div>
                    <p className={cn(
                      "mt-3 text-xs font-medium text-center px-1",
                      isBlocked ? "text-critical" : isDone || isCurrent ? "text-navy" : "text-muted-foreground",
                    )}>
                      {step.name}
                    </p>
                    {isBlocked && <p className="text-[10px] text-critical mt-1">{selected.diasParado}d parado</p>}
                  </div>
                  {idx < selected.steps.length - 1 && (
                    <ArrowRight className={cn("h-4 w-4 mt-3.5 shrink-0", isDone ? "text-navy" : "text-border")} />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </Card>
    </>
  );
}
