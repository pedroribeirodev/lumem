import { Button } from "@/presentation/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/presentation/components/ui/card";

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center p-8">
      <Card className="max-w-2xl w-full">
        <CardHeader>
          <CardTitle className="text-4xl">Lumem</CardTitle>
          <CardDescription className="text-lg">
            Monitore e analise seus perfis do Instagram com insights gerados por IA
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <p className="text-muted-foreground">Funcionalidades do MVP:</p>
            <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground">
              <li>Adicionar perfis do Instagram (handle)</li>
              <li>Coleta diária de posts do feed (últimas 24h)</li>
              <li>Geração de resumo em bullet points (LLM)</li>
              <li>Análise de sentimento de comentários</li>
              <li>Alertas de posts virais (≥ 2.5× da média)</li>
              <li>Entrega por e-mail (Resend) e painel web</li>
            </ul>
            <div className="pt-4">
              <Button size="lg">Começar</Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
