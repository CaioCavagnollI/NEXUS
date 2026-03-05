"use client"

import { useState } from "react"
import { Send, Bot, User, Sparkles, BookOpen, Dumbbell, Apple, Brain } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface Message {
  id: number
  role: "assistant" | "user"
  content: string
  source?: string
}

const initialMessages: Message[] = [
  {
    id: 1,
    role: "assistant",
    content: "Olá! Sou a Nexus AI. Fui treinada com os 9 livros do Caio Cavagnolli e com literatura científica revisada por pares. Pergunte-me sobre Periodização, Nutrição, Biomecânica ou Treino.",
    source: "Sistema"
  }
]

const quickActions = [
  { icon: Dumbbell, label: "Periodização", prompt: "Explique os princípios da periodização ondulada" },
  { icon: Apple, label: "Nutrição", prompt: "Qual a importância da proteína para hipertrofia?" },
  { icon: Brain, label: "Recuperação", prompt: "Como otimizar a recuperação entre treinos?" },
  { icon: BookOpen, label: "Biomecânica", prompt: "Qual a biomecânica correta do supino?" },
]

export function AIMentorPage() {
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleSend = async (text?: string) => {
    const messageText = text || input
    if (!messageText.trim() || isLoading) return

    const userMessage: Message = {
      id: messages.length + 1,
      role: "user",
      content: messageText
    }

    setMessages(prev => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: messages.length + 2,
        role: "assistant",
        content: getAIResponse(messageText),
        source: "Prescrição e Periodização, Cap. 4 - Cavagnolli (2023)"
      }
      setMessages(prev => [...prev, aiResponse])
      setIsLoading(false)
    }, 1500)
  }

  const getAIResponse = (query: string): string => {
    const lowerQuery = query.toLowerCase()
    if (lowerQuery.includes("periodização") || lowerQuery.includes("ondulada")) {
      return "A periodização ondulada (DUP - Daily Undulating Periodization) é uma estratégia que varia intensidade e volume dentro da mesma semana. Diferente da periodização linear tradicional, a DUP permite estímulos variados que otimizam adaptações neurais e estruturais.\n\nPrincípios fundamentais:\n• Variação de intensidade (leve, moderado, pesado)\n• Alternância de foco (força, hipertrofia, potência)\n• Menor monotonia e platô\n\nEstudos mostram que a DUP pode ser superior à periodização linear para indivíduos treinados."
    }
    if (lowerQuery.includes("proteína") || lowerQuery.includes("hipertrofia")) {
      return "Para otimização da síntese proteica muscular, a literatura recomenda:\n\n• 1.6-2.2g de proteína por kg de peso corporal por dia\n• Distribuição em 4-5 refeições com 0.4g/kg por refeição\n• Ingestão pós-treino não é tão crítica quanto se pensava\n• Qualidade proteica (DIAAS) importa para fontes vegetais\n\nO limiar de leucina (~2.5g por refeição) é essencial para maximizar a resposta anabólica."
    }
    if (lowerQuery.includes("recuperação") || lowerQuery.includes("descanso")) {
      return "A recuperação é um processo multifatorial. Principais estratégias baseadas em evidências:\n\n• Sono: 7-9 horas, priorizar qualidade e consistência\n• Nutrição: Carboidratos para reposição de glicogênio\n• Gerenciamento de estresse: Cortisol crônico prejudica adaptações\n• Deload: Redução programada de volume a cada 4-6 semanas\n\nFerramentas como crioterapia e massagem têm efeitos modestos comparados aos fundamentos acima."
    }
    return "Baseado nos princípios da metodologia Nexus, posso explicar que cada aspecto do treinamento deve ser fundamentado em evidências científicas. A individualização é chave - não existem protocolos universais.\n\nPoderia especificar sua dúvida? Posso ajudar com:\n• Periodização e programação\n• Biomecânica de exercícios\n• Nutrição esportiva\n• Fisiologia do exercício"
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <div className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 md:top-16 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
              <Bot className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h1 className="font-bold flex items-center gap-2">
                Nexus AI Mentor
                <Badge className="bg-primary/10 text-primary border-primary/20 text-xs">
                  <Sparkles className="w-3 h-3 mr-1" />
                  RAG
                </Badge>
              </h1>
              <p className="text-sm text-muted-foreground">Treinada com 9 livros + literatura científica</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      {messages.length <= 1 && (
        <div className="container mx-auto px-4 py-6">
          <p className="text-sm text-muted-foreground mb-4">Sugestões para começar:</p>
          <div className="grid grid-cols-2 gap-3">
            {quickActions.map((action) => (
              <button
                type="button"
                key={action.label}
                onClick={() => handleSend(action.prompt)}
                className="p-4 rounded-lg bg-card border border-border hover:border-primary/50 transition-colors text-left"
              >
                <action.icon className="w-5 h-5 text-primary mb-2" />
                <p className="font-medium text-sm">{action.label}</p>
                <p className="text-xs text-muted-foreground line-clamp-1">{action.prompt}</p>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Messages */}
      <div className="flex-1 container mx-auto px-4 py-4 space-y-4 overflow-y-auto">
        {messages.map((message) => (
          <div
            key={message.id}
            className={cn(
              "flex gap-3",
              message.role === "user" ? "justify-end" : "justify-start"
            )}
          >
            {message.role === "assistant" && (
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4 text-primary" />
              </div>
            )}
            <Card className={cn(
              "max-w-[85%] md:max-w-[70%]",
              message.role === "user" 
                ? "bg-primary text-primary-foreground" 
                : "bg-card"
            )}>
              <CardContent className="p-3 md:p-4">
                <p className="text-sm whitespace-pre-line leading-relaxed">{message.content}</p>
                {message.source && message.role === "assistant" && (
                  <div className="mt-3 pt-3 border-t border-border/50">
                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                      <BookOpen className="w-3 h-3" />
                      Fonte: {message.source}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
            {message.role === "user" && (
              <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center shrink-0">
                <User className="w-4 h-4" />
              </div>
            )}
          </div>
        ))}
        
        {isLoading && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
              <Bot className="w-4 h-4 text-primary" />
            </div>
            <Card className="bg-card">
              <CardContent className="p-4">
                <div className="flex gap-1">
                  <span className="w-2 h-2 bg-primary/60 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                  <span className="w-2 h-2 bg-primary/60 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                  <span className="w-2 h-2 bg-primary/60 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="border-t border-border bg-card/95 backdrop-blur-sm sticky bottom-16 md:bottom-0">
        <div className="container mx-auto px-4 py-4">
          <form 
            onSubmit={(e) => {
              e.preventDefault()
              handleSend()
            }}
            className="flex gap-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Pergunte sobre treino, nutrição, periodização..."
              className="flex-1 bg-secondary border border-border rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 placeholder:text-muted-foreground"
            />
            <Button 
              type="submit" 
              size="icon" 
              className="h-12 w-12 bg-primary hover:bg-primary/90"
              disabled={!input.trim() || isLoading}
            >
              <Send className="w-5 h-5" />
            </Button>
          </form>
        </div>
      </div>
    </div>
  )
}
