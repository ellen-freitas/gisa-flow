import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Activity, AlertTriangle, Gauge, Timer, TrendingUp, TrendingDown,
  Sparkles, ArrowUpRight, Filter,
} from "lucide-react";
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  LineChart, Line, Legend,
} from "recharts";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Dashboard - Eficiência Operacional" },
    { name: "description", content: "GisaFlow: monitoramento das atividades em andamento, processos críticos e gargalos operacionais da empresa." },
    { property: "og:title", content: "Dashboard - Eficiência Operacional" },
    { property: "og:description", content: "GisaFlow: monitoramento das atividades em andamento, processos críticos e gargalos operacionais da empresa." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: Dashboard,
});

const kpis = [
  { label: "Demandas em Fluxo", value: "1.284", delta: "+8,2%", trend: "up", icon: Activity, tone: "navy" },
  { label: "Processos Retidos (Gargalos)", value: "47", delta: "+12 esta semana", trend: "up", icon: AlertTriangle, tone: "critical" },
  { label: "Índice de Produtividade Global", value: "87,4%", delta: "+3,1%", trend: "up", icon: Gauge, tone: "navy" },
  { label: "Aderência ao SLA", value: "92,6%", delta: "−1,4%", trend: "down", icon: Timer, tone: "navy" },
];

const cycleData = [
  { setor: "Engenharia", tempo: 4.2, meta: 5 },
  { setor: "Operações", tempo: 3.1, meta: 4 },
  { setor: "Comercial", tempo: 2.4, meta: 3 },
  { setor: "Suprimentos", tempo: 7.8, meta: 5 },
  { setor: "Jurídico", tempo: 5.6, meta: 4 },
  { setor: "Financeiro", tempo: 3.8, meta: 4 },
];

const trendData = [
  { week: "Sem 1", concluidos: 142, gargalos: 38 },
  { week: "Sem 2", concluidos: 158, gargalos: 42 },
  { week: "Sem 3", concluidos: 171, gargalos: 35 },
  { week: "Sem 4", concluidos: 184, gargalos: 47 },
  { week: "Sem 5", concluidos: 196, gargalos: 41 },
  { week: "Sem 6", concluidos: 213, gargalos: 33 },
];

function Dashboard() {
  return (
    <>
      <PageHeader
        eyebrow="Visão Executiva"
        title="Dashboard - Eficiência Operacional"
        description="Monitoramento em tempo real das atividades em andamento, processos críticos e gargalos operacionais da empresa."
        actions={
          <>
            <Button variant="outline" className="gap-2 h-10"><Filter className="h-4 w-4" /> Filtros</Button>
            <Button className="h-10 gap-2 bg-critical hover:bg-critical/90 text-critical-foreground">
              Exportar relatório <ArrowUpRight className="h-4 w-4" />
            </Button>
          </>
        }
      />

      {/* KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        {kpis.map((k) => {
          const isCritical = k.tone === "critical";
          return (
            <Card key={k.label} className="p-5 border-border bg-card relative overflow-hidden">
              {isCritical && <div className="absolute inset-x-0 top-0 h-1 bg-critical" />}
              <div className="flex items-start justify-between mb-4">
                <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${isCritical ? "bg-critical-soft text-critical" : "bg-secondary text-navy"}`}>
                  <k.icon className="h-5 w-5" />
                </div>
                <Badge variant="outline" className={`gap-1 text-[11px] font-medium ${k.trend === "up" && !isCritical ? "border-success/30 text-success" : isCritical ? "border-critical/30 text-critical bg-critical-soft" : "border-border text-muted-foreground"}`}>
                  {k.trend === "up" ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                  {k.delta}
                </Badge>
              </div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground mb-1">{k.label}</p>
              <p className={`text-3xl font-semibold tracking-tight ${isCritical ? "text-critical" : "text-navy"}`}>{k.value}</p>
            </Card>
          );
        })}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-8">
        <Card className="lg:col-span-2 p-6 border-border">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-navy">Tempo médio de ciclo por setor</h3>
              <p className="text-sm text-muted-foreground">Dias úteis vs. meta SLA</p>
            </div>
            <Badge variant="outline" className="text-[11px]">Últimos 30 dias</Badge>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={cycleData} barGap={6}>
              <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.92 0.01 250)" vertical={false} />
              <XAxis dataKey="setor" stroke="oklch(0.5 0.03 258)" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="oklch(0.5 0.03 258)" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid oklch(0.92 0.01 250)", fontSize: 12 }} />
              <Bar dataKey="meta" fill="oklch(0.85 0.02 250)" radius={[6, 6, 0, 0]} name="Meta" />
              <Bar dataKey="tempo" fill="oklch(0.32 0.08 260)" radius={[6, 6, 0, 0]} name="Tempo real" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* AI insight card */}
        <Card className="p-6 border-border bg-gradient-to-br from-navy to-[oklch(0.32_0.08_260)] text-navy-foreground relative overflow-hidden">
          <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-critical/20 blur-2xl" />
          <div className="relative">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 backdrop-blur">
                  <Sparkles className="h-4 w-4" />
                </div>
                <span className="text-sm font-semibold">Insights de IA</span>
              </div>
              <Badge className="bg-white/10 text-white border-white/20 hover:bg-white/15 text-[10px]">
                Tempo real
              </Badge>
            </div>

            <div className="space-y-4">
              <div className="rounded-xl bg-white/5 backdrop-blur p-4 border border-white/10">
                <p className="text-[11px] uppercase tracking-wider text-white/60 mb-1.5">Impacto humano</p>
                <p className="text-sm leading-relaxed">
                  A otimização do setor de <strong>Engenharia</strong> reduziu a sobrecarga de trabalho em <span className="text-critical-soft font-semibold">14%</span> esta semana, promovendo um ambiente mais produtivo.
                </p>
              </div>
              <div className="rounded-xl bg-white/5 backdrop-blur p-4 border border-white/10">
                <p className="text-[11px] uppercase tracking-wider text-white/60 mb-1.5">Alerta de gargalo</p>
                <p className="text-sm leading-relaxed">
                  <strong>Suprimentos</strong> opera 22% acima da capacidade. Recomenda-se redistribuição para evitar horas extras.
                </p>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Trend chart */}
      <Card className="p-6 border-border">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-navy">Evolução semanal de processos</h3>
            <p className="text-sm text-muted-foreground">Concluídos vs. gargalos identificados</p>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={trendData}>
            <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.92 0.01 250)" vertical={false} />
            <XAxis dataKey="week" stroke="oklch(0.5 0.03 258)" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="oklch(0.5 0.03 258)" fontSize={12} tickLine={false} axisLine={false} />
            <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid oklch(0.92 0.01 250)", fontSize: 12 }} />
            <Legend wrapperStyle={{ fontSize: 12, paddingTop: 12 }} />
            <Line type="monotone" dataKey="concluidos" stroke="oklch(0.32 0.08 260)" strokeWidth={2.5} dot={{ r: 4 }} name="Concluídos" />
            <Line type="monotone" dataKey="gargalos" stroke="oklch(0.65 0.22 0)" strokeWidth={2.5} dot={{ r: 4 }} name="Gargalos" />
          </LineChart>
        </ResponsiveContainer>
      </Card>
    </>
  );
}
