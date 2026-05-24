import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Leaf, TrendingDown, TrendingUp, GraduationCap, Heart, Clock } from "lucide-react";
import {
  ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, Legend,
} from "recharts";

export const Route = createFileRoute("/ods8")({
  head: () => ({ meta: [{ title: "Relatório ODS 8 · GisaFlow" }] }),
  component: Ods8Page,
});

const eficiencia = [
  { trim: "Q1", anterior: 72, atual: 81 },
  { trim: "Q2", anterior: 75, atual: 84 },
  { trim: "Q3", anterior: 78, atual: 87 },
  { trim: "Q4", anterior: 80, atual: 91 },
];

const horasExtras = [
  { name: "Estresse de processos", value: 28, color: "oklch(0.65 0.22 0)" },
  { name: "Demanda planejada", value: 42, color: "oklch(0.32 0.08 260)" },
  { name: "Projetos estratégicos", value: 30, color: "oklch(0.55 0.12 260)" },
];

const desenvolvimento = [
  { area: "Engenharia", capacitacoes: 38, certificacoes: 12 },
  { area: "Operações", capacitacoes: 52, certificacoes: 18 },
  { area: "Comercial", capacitacoes: 24, certificacoes: 8 },
  { area: "Suprimentos", capacitacoes: 31, certificacoes: 10 },
];

function Ods8Page() {
  return (
    <>
      <PageHeader
        eyebrow="Impacto e Produtividade"
        title="Relatório ODS 8"
        description="Trabalho decente e crescimento econômico. Acompanhe como a otimização de processos converte eficiência operacional em valor humano."
        actions={
          <Badge className="bg-navy text-navy-foreground gap-1.5 h-9 px-3">
            <Leaf className="h-3.5 w-3.5" /> Meta 8.2 — Produtividade Econômica
          </Badge>
        }
      />

      {/* Hero impact metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <Card className="p-6 border-border bg-gradient-to-br from-navy to-[oklch(0.28_0.07_260)] text-navy-foreground">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="h-4 w-4" />
            <span className="text-xs font-semibold uppercase tracking-wider">Eficiência</span>
          </div>
          <p className="text-4xl font-semibold mb-1">+14%</p>
          <p className="text-sm text-white/70">Crescimento de produtividade vs. ano anterior</p>
        </Card>
        <Card className="p-6 border-critical/20 bg-critical-soft">
          <div className="flex items-center gap-2 mb-4 text-critical">
            <TrendingDown className="h-4 w-4" />
            <span className="text-xs font-semibold uppercase tracking-wider">Horas extras por estresse</span>
          </div>
          <p className="text-4xl font-semibold text-critical mb-1">−32%</p>
          <p className="text-sm text-critical/80">Menos horas extras causadas por gargalos</p>
        </Card>
        <Card className="p-6 border-border">
          <div className="flex items-center gap-2 mb-4 text-navy">
            <GraduationCap className="h-4 w-4" />
            <span className="text-xs font-semibold uppercase tracking-wider">Desenvolvimento</span>
          </div>
          <p className="text-4xl font-semibold text-navy mb-1">145</p>
          <p className="text-sm text-muted-foreground">Capacitações realizadas no semestre</p>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-8">
        <Card className="lg:col-span-2 p-6 border-border">
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-navy">Evolução da eficiência operacional</h3>
            <p className="text-sm text-muted-foreground">Índice de produtividade — ano anterior vs. atual</p>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={eficiencia} barGap={8}>
              <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.92 0.01 250)" vertical={false} />
              <XAxis dataKey="trim" stroke="oklch(0.5 0.03 258)" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="oklch(0.5 0.03 258)" fontSize={12} tickLine={false} axisLine={false} unit="%" />
              <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid oklch(0.92 0.01 250)", fontSize: 12 }} />
              <Legend wrapperStyle={{ fontSize: 12, paddingTop: 12 }} />
              <Bar dataKey="anterior" fill="oklch(0.85 0.02 250)" radius={[6, 6, 0, 0]} name="2024" />
              <Bar dataKey="atual" fill="oklch(0.32 0.08 260)" radius={[6, 6, 0, 0]} name="2025" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-6 border-border">
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-navy">Origem das horas extras</h3>
            <p className="text-sm text-muted-foreground">Distribuição por causa</p>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={horasExtras} dataKey="value" innerRadius={50} outerRadius={80} paddingAngle={2}>
                {horasExtras.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid oklch(0.92 0.01 250)", fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-2">
            {horasExtras.map((h) => (
              <div key={h.name} className="flex items-center gap-2 text-xs">
                <span className="h-2 w-2 rounded-full" style={{ background: h.color }} />
                <span className="flex-1 text-muted-foreground">{h.name}</span>
                <span className="font-semibold text-navy">{h.value}%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Development chart */}
      <Card className="p-6 border-border mb-8">
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-navy">Desenvolvimento profissional por setor</h3>
          <p className="text-sm text-muted-foreground">Capacitações e certificações no semestre</p>
        </div>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={desenvolvimento} layout="vertical" barGap={4}>
            <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.92 0.01 250)" horizontal={false} />
            <XAxis type="number" stroke="oklch(0.5 0.03 258)" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis type="category" dataKey="area" stroke="oklch(0.5 0.03 258)" fontSize={12} tickLine={false} axisLine={false} width={100} />
            <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid oklch(0.92 0.01 250)", fontSize: 12 }} />
            <Legend wrapperStyle={{ fontSize: 12, paddingTop: 12 }} />
            <Bar dataKey="capacitacoes" fill="oklch(0.32 0.08 260)" radius={[0, 6, 6, 0]} name="Capacitações" />
            <Bar dataKey="certificacoes" fill="oklch(0.65 0.22 0)" radius={[0, 6, 6, 0]} name="Certificações" />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {/* Impact narrative */}
      <Card className="p-6 border-border bg-gradient-to-br from-card to-secondary">
        <div className="flex items-center gap-2 mb-5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy text-navy-foreground">
            <Heart className="h-4 w-4" />
          </div>
          <h3 className="text-lg font-semibold text-navy">Impacto humano</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { icon: Clock, label: "Horas devolvidas às equipes", value: "2.184h", desc: "Tempo recuperado por desbloqueio de processos" },
            { icon: TrendingDown, label: "Redução de turnover", value: "−18%", desc: "Comparado ao mesmo período do ano anterior" },
            { icon: GraduationCap, label: "Investimento em pessoas", value: "R$ 1,2M", desc: "Programas de desenvolvimento profissional" },
          ].map((item) => (
            <div key={item.label} className="rounded-xl bg-card border border-border p-5">
              <item.icon className="h-5 w-5 text-critical mb-3" />
              <p className="text-2xl font-semibold text-navy mb-1">{item.value}</p>
              <p className="text-xs font-medium text-foreground mb-1">{item.label}</p>
              <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </Card>
    </>
  );
}
