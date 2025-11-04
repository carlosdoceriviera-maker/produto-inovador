'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { Leaf, Car, Home, Plane, Zap, TrendingDown } from 'lucide-react'

const carbonData = [
  { day: 'Seg', co2: 14.2 },
  { day: 'Ter', co2: 13.8 },
  { day: 'Qua', co2: 15.1 },
  { day: 'Qui', co2: 12.5 },
  { day: 'Sex', co2: 11.9 },
  { day: 'Sáb', co2: 10.3 },
  { day: 'Dom', co2: 12.5 },
]

export default function Dashboard() {
  const [carbonFootprint, setCarbonFootprint] = useState(12.5)
  const [suggestions, setSuggestions] = useState([
    'Considere usar transporte público em vez de carro para reduzir 2.3 kg CO₂/dia',
    'Troque lâmpadas incandescentes por LED para economizar energia',
    'Reduza o consumo de carne vermelha e opte por opções vegetarianas'
  ])

  const [activity, setActivity] = useState('')
  const [category, setCategory] = useState('')
  const [description, setDescription] = useState('')

  const handleAddActivity = () => {
    // Aqui seria integrada com IA para calcular impacto
    console.log('Adicionando atividade:', { activity, category, description })
    // Reset form
    setActivity('')
    setCategory('')
    setDescription('')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Leaf className="h-8 w-8 text-green-600" />
              <span className="text-2xl font-bold text-green-800">EcoTracker</span>
            </div>
            <Badge variant="secondary">Pegada Atual: {carbonFootprint} kg CO₂/dia</Badge>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Carbon Footprint Overview */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingDown className="h-5 w-5" />
                  Sua Pegada de Carbono
                </CardTitle>
                <CardDescription>
                  Monitoramento diário do seu impacto ambiental
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold">{carbonFootprint} kg CO₂</span>
                    <span className="text-sm text-green-600">-8% vs ontem</span>
                  </div>
                  <Progress value={65} className="h-3" />
                  <p className="text-sm text-gray-600">
                    Meta diária: 15 kg CO₂ | Você está 35% abaixo da meta!
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Carbon Trend Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Tendência Semanal</CardTitle>
                <CardDescription>
                  Evolução da sua pegada de carbono nos últimos 7 dias
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={carbonData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip formatter={(value) => [`${value} kg CO₂`, 'Pegada']} />
                    <Line
                      type="monotone"
                      dataKey="co2"
                      stroke="#16a34a"
                      strokeWidth={2}
                      dot={{ fill: '#16a34a' }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Add Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Adicionar Atividade</CardTitle>
                <CardDescription>
                  Registre suas atividades diárias para cálculo preciso da pegada
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="activity">Atividade</Label>
                    <Input
                      id="activity"
                      placeholder="Ex: Dirigir para o trabalho"
                      value={activity}
                      onChange={(e) => setActivity(e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="category">Categoria</Label>
                    <Select value={category} onValueChange={setCategory}>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione categoria" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="transport">Transporte</SelectItem>
                        <SelectItem value="energy">Energia</SelectItem>
                        <SelectItem value="food">Alimentação</SelectItem>
                        <SelectItem value="waste">Resíduos</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div>
                  <Label htmlFor="description">Descrição (opcional)</Label>
                  <Textarea
                    id="description"
                    placeholder="Detalhes adicionais..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </div>
                <Button onClick={handleAddActivity} className="w-full">
                  Adicionar Atividade
                </Button>
              </CardContent>
            </Card>

            {/* AI Suggestions */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5" />
                  Sugestões da IA
                </CardTitle>
                <CardDescription>
                  Recomendações personalizadas baseadas nos seus dados
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {suggestions.map((suggestion, index) => (
                    <div key={index} className="p-3 bg-green-50 rounded-lg border-l-4 border-green-500">
                      <p className="text-sm">{suggestion}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Quick Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Estatísticas Rápidas</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Car className="h-4 w-4 text-blue-500" />
                    <span className="text-sm">Transporte</span>
                  </div>
                  <span className="font-semibold">4.2 kg</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Home className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Casa</span>
                  </div>
                  <span className="font-semibold">3.8 kg</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Plane className="h-4 w-4 text-purple-500" />
                    <span className="text-sm">Viagens</span>
                  </div>
                  <span className="font-semibold">2.1 kg</span>
                </div>
              </CardContent>
            </Card>

            {/* Achievements */}
            <Card>
              <CardHeader>
                <CardTitle>Conquistas</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Badge variant="secondary" className="w-full justify-center py-2">
                    🌱 7 dias consecutivos reduzindo CO₂
                  </Badge>
                  <Badge variant="secondary" className="w-full justify-center py-2">
                    🚲 Ciclista da Semana
                  </Badge>
                  <Badge variant="secondary" className="w-full justify-center py-2">
                    💡 Economizou 50 kWh este mês
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}