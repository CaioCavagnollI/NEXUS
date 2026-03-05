"use client"

import { Lock, Star, ShoppingCart, BookOpen, FileText, Gift, ChevronRight, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const featuredBox = {
  title: "Box Caio Cavagnolli",
  subtitle: "Coleção Completa - 9 Livros",
  originalPrice: 400,
  salePrice: 197.90,
  discount: 51,
  items: [
    "Prescrição e Periodização",
    "Biomecânica Aplicada",
    "Fisiologia do Exercício",
    "Nutrição Esportiva",
    "Psicologia do Treino",
    "Anatomia Funcional",
    "Avaliação Física",
    "Treinamento de Força",
    "Recuperação e Sono"
  ]
}

const books = [
  { id: 1, title: "Prescrição e Periodização", author: "Caio Cavagnolli", price: 49.90, category: "Treino", color: "bg-primary" },
  { id: 2, title: "Biomecânica Aplicada", author: "Caio Cavagnolli", price: 44.90, category: "Ciência", color: "bg-accent" },
  { id: 3, title: "Fisiologia do Exercício", author: "Caio Cavagnolli", price: 54.90, category: "Fisiologia", color: "bg-green-600" },
  { id: 4, title: "Nutrição Esportiva", author: "Caio Cavagnolli", price: 39.90, category: "Nutrição", color: "bg-orange-500" },
  { id: 5, title: "Psicologia do Treino", author: "Caio Cavagnolli", price: 34.90, category: "Psicologia", color: "bg-purple-500" },
  { id: 6, title: "Anatomia Funcional", author: "Caio Cavagnolli", price: 47.90, category: "Anatomia", color: "bg-red-500" },
]

export function LibraryPage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-3 mb-2">
          <BookOpen className="w-6 h-6 text-accent" />
          <h1 className="text-2xl md:text-3xl font-bold">Nexus Publishing</h1>
        </div>
        <p className="text-muted-foreground">Livros e conteúdos científicos de alta qualidade</p>
      </section>

      {/* Featured Box */}
      <section className="container mx-auto px-4 pb-8">
        <Card className="bg-gradient-to-br from-accent/10 via-card to-card border-accent/30 overflow-hidden relative">
          <div className="absolute top-4 right-4">
            <Badge className="bg-accent text-accent-foreground">
              -{featuredBox.discount}% OFF
            </Badge>
          </div>
          <CardContent className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <Star className="w-5 h-5 text-accent fill-accent" />
              <span className="text-sm font-medium text-accent">Best-Seller</span>
            </div>
            
            <h2 className="text-2xl md:text-3xl font-bold mb-2">{featuredBox.title}</h2>
            <p className="text-muted-foreground mb-6">{featuredBox.subtitle}</p>

            {/* Book List Preview */}
            <div className="mb-6 grid grid-cols-1 md:grid-cols-3 gap-2">
              {featuredBox.items.slice(0, 6).map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <BookOpen className="w-3 h-3 text-accent shrink-0" />
                  <span className="truncate">{item}</span>
                </div>
              ))}
            </div>
            
            {featuredBox.items.length > 6 && (
              <p className="text-sm text-muted-foreground mb-6">+ {featuredBox.items.length - 6} mais livros inclusos</p>
            )}

            {/* Pricing */}
            <div className="flex items-end gap-3 mb-6">
              <span className="text-sm text-muted-foreground line-through">
                R$ {featuredBox.originalPrice.toFixed(2)}
              </span>
              <span className="text-3xl md:text-4xl font-bold text-accent">
                R$ {featuredBox.salePrice.toFixed(2)}
              </span>
            </div>

            <Button size="lg" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
              <Lock className="w-4 h-4 mr-2" />
              Comprar Agora
            </Button>
          </CardContent>
        </Card>
      </section>

      {/* Books Grid */}
      <section className="container mx-auto px-4 pb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold">Todos os Livros</h2>
          <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80">
            Filtrar
            <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {books.map((book) => (
            <Card key={book.id} className="bg-card border-border overflow-hidden group">
              <div className={`aspect-[3/4] ${book.color} flex items-center justify-center relative`}>
                <div className="absolute inset-0 bg-black/20" />
                <div className="text-center p-4 relative z-10">
                  <BookOpen className="w-10 h-10 text-white/80 mx-auto mb-2" />
                  <h3 className="text-white font-bold text-sm md:text-base leading-tight">{book.title}</h3>
                </div>
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Button size="sm" className="bg-white text-black hover:bg-white/90">
                    <ShoppingCart className="w-4 h-4 mr-1" />
                    Comprar
                  </Button>
                </div>
              </div>
              <CardContent className="p-3">
                <Badge variant="outline" className="text-xs mb-2 border-primary/30 text-primary">
                  {book.category}
                </Badge>
                <p className="text-xs text-muted-foreground mb-1">{book.author}</p>
                <p className="font-bold text-accent">R$ {book.price.toFixed(2)}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Publish CTA */}
      <section className="container mx-auto px-4 pb-24 md:pb-8">
        <Card className="bg-gradient-to-br from-primary/10 via-card to-card border-primary/30">
          <CardContent className="p-6 md:p-8">
            <div className="flex flex-col md:flex-row md:items-center gap-6">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="w-5 h-5 text-primary" />
                  <span className="text-sm font-medium text-primary">Para Autores</span>
                </div>
                <h2 className="text-2xl md:text-3xl font-bold mb-3">Publique sua Obra no Nexus</h2>
                <p className="text-muted-foreground mb-4">
                  Receba <span className="text-primary font-semibold">90% dos royalties</span>. 
                  Submeta seu livro acadêmico e faça parte da maior plataforma de conteúdo científico sobre treino.
                </p>
                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-primary" />
                    <span>Revisão profissional</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Gift className="w-4 h-4 text-primary" />
                    <span>Marketing incluso</span>
                  </div>
                </div>
              </div>
              <div className="md:shrink-0">
                <Button size="lg" className="w-full md:w-auto bg-primary hover:bg-primary/90 text-primary-foreground">
                  <FileText className="w-4 h-4 mr-2" />
                  Enviar Manuscrito
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  )
}
