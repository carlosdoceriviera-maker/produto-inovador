import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.NEXT_PUBLIC_OPENAI_API_KEY,
  dangerouslyAllowBrowser: true // Note: In production, this should be done server-side
})

export async function generateCarbonSuggestions(activities: string[]): Promise<string[]> {
  try {
    const prompt = `Baseado nas seguintes atividades diárias do usuário: ${activities.join(', ')}.
    Gere 3 sugestões práticas e personalizadas para reduzir a pegada de carbono.
    Cada sugestão deve ser concisa (máximo 100 caracteres) e focada em sustentabilidade.
    Formate como uma lista simples.`

    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 200,
    })

    const suggestions = response.choices[0]?.message?.content?.split('\n').filter(s => s.trim()) || []
    return suggestions.slice(0, 3)
  } catch (error) {
    console.error('Erro ao gerar sugestões:', error)
    // Fallback para sugestões padrão
    return [
      'Considere usar transporte público em vez de carro',
      'Reduza o consumo de energia em casa',
      'Opte por alimentos locais e sazonais'
    ]
  }
}