import { Button } from "@/components/ui/button";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-muted/40">
      {/* Header provisório */}
      <header className="border-b bg-background p-4 flex justify-between items-center">
        <h1 className="text-xl font-semibold">FinApp</h1>
        <Button variant="outline" size="sm">
          Sair
        </Button>
      </header>

      {/* Conteúdo da página */}
      <main className="p-6 container mx-auto">{children}</main>
    </div>
  );
}
