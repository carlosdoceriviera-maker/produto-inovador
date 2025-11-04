import React from 'react';
import Link from 'next/link';

export default function ProductPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <h1 className="text-3xl font-bold text-indigo-600">AquaVision</h1>
              <span className="ml-2 text-sm text-gray-500">Revolucionando a Comunicação Global</span>
            </div>
            <nav className="hidden md:flex space-x-8">
              <Link href="/" className="text-gray-700 hover:text-indigo-600">Home</Link>
              <Link href="/dashboard" className="text-gray-700 hover:text-indigo-600">Dashboard</Link>
              <Link href="#features" className="text-gray-700 hover:text-indigo-600">Features</Link>
              <Link href="#pricing" className="text-gray-700 hover:text-indigo-600">Pricing</Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-5xl font-extrabold text-gray-900 mb-8">
            Veja o Mundo em Qualquer Idioma com <span className="text-indigo-600">AquaVision</span>
          </h2>
          <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
            Óculos inteligentes revolucionários que traduzem idiomas em tempo real através de realidade aumentada.
            Já conquistou milhões de usuários em 50+ países, gerando receita de $500 milhões em vendas globais.
          </p>
          <div className="flex justify-center space-x-4 mb-12">
            <button className="bg-indigo-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-indigo-700 transition duration-300">
              Compre Agora - $299
            </button>
            <button className="border-2 border-indigo-600 text-indigo-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-indigo-50 transition duration-300">
              Saiba Mais
            </button>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-6 max-w-md mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Por que as pessoas estão comprando?</h3>
            <ul className="text-left text-gray-600 space-y-2">
              <li>✅ Tradução instantânea em 100+ idiomas</li>
              <li>✅ Realidade aumentada para informações contextuais</li>
              <li>✅ Bateria de 24h com carregamento solar</li>
              <li>✅ Integração com apps de viagem e negócios</li>
              <li>✅ Design elegante e confortável</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-4xl font-bold text-center text-gray-900 mb-16">Recursos Inovadores</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="bg-indigo-100 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6">
                <svg className="w-12 h-12 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 4V2a1 1 0 011-1h8a1 1 0 011 1v2m-9 0h10m-9 0V1m10 3V1m0 3l1 1v16a2 2 0 01-2 2H6a2 2 0 01-2-2V5l1-1z" />
                </svg>
              </div>
              <h4 className="text-2xl font-semibold text-gray-900 mb-4">Tradução em Tempo Real</h4>
              <p className="text-gray-600">Converse naturalmente em qualquer idioma. Nossa IA avançada detecta e traduz automaticamente.</p>
            </div>
            <div className="text-center">
              <div className="bg-indigo-100 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6">
                <svg className="w-12 h-12 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h4 className="text-2xl font-semibold text-gray-900 mb-4">Realidade Aumentada</h4>
              <p className="text-gray-600">Sobreponha informações úteis no seu campo de visão: direções, preços, históricos culturais.</p>
            </div>
            <div className="text-center">
              <div className="bg-indigo-100 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6">
                <svg className="w-12 h-12 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h4 className="text-2xl font-semibold text-gray-900 mb-4">Sustentabilidade</h4>
              <p className="text-gray-600">Carregamento solar integrado economiza energia e reduz pegada de carbono. Reciclável em 95%.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-4xl font-bold text-center text-gray-900 mb-16">O que Nossos Usuários Dizem</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <p className="text-gray-600 mb-4">"AquaVision mudou minha vida! Viajei pelo mundo sem barreiras linguísticas."</p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-indigo-200 rounded-full flex items-center justify-center mr-4">
                  <span className="text-indigo-600 font-semibold">M</span>
                </div>
                <div>
                  <p className="font-semibold">Maria Silva</p>
                  <p className="text-sm text-gray-500">Turista, Brasil</p>
                </div>
              </div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <p className="text-gray-600 mb-4">"Como executivo, fecho negócios internacionais muito mais rápido agora."</p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-indigo-200 rounded-full flex items-center justify-center mr-4">
                  <span className="text-indigo-600 font-semibold">J</span>
                </div>
                <div>
                  <p className="font-semibold">João Santos</p>
                  <p className="text-sm text-gray-500">Empresário, Portugal</p>
                </div>
              </div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <p className="text-gray-600 mb-4">"A tecnologia é incrível. Recomendo para todos que viajam."</p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-indigo-200 rounded-full flex items-center justify-center mr-4">
                  <span className="text-indigo-600 font-semibold">A</span>
                </div>
                <div>
                  <p className="font-semibold">Ana Costa</p>
                  <p className="text-sm text-gray-500">Jornalista, Espanha</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-4xl font-bold text-center text-gray-900 mb-16">Escolha Seu Plano</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-8 rounded-lg text-center">
              <h4 className="text-2xl font-semibold text-gray-900 mb-4">Básico</h4>
              <p className="text-4xl font-bold text-indigo-600 mb-6">$299</p>
              <ul className="text-gray-600 space-y-2 mb-8">
                <li>Óculos AquaVision</li>
                <li>Tradução em 50 idiomas</li>
                <li>Bateria 12h</li>
                <li>Garantia 1 ano</li>
              </ul>
              <button className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition duration-300">
                Comprar
              </button>
            </div>
            <div className="bg-indigo-600 p-8 rounded-lg text-center text-white">
              <h4 className="text-2xl font-semibold mb-4">Premium</h4>
              <p className="text-4xl font-bold mb-6">$399</p>
              <ul className="space-y-2 mb-8">
                <li>Tudo do Básico +</li>
                <li>Tradução ilimitada</li>
                <li>Bateria 24h com solar</li>
                <li>AR avançado</li>
                <li>Suporte prioritário</li>
              </ul>
              <button className="bg-white text-indigo-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition duration-300">
                Comprar Premium
              </button>
            </div>
            <div className="bg-gray-50 p-8 rounded-lg text-center">
              <h4 className="text-2xl font-semibold text-gray-900 mb-4">Empresarial</h4>
              <p className="text-4xl font-bold text-indigo-600 mb-6">$599</p>
              <ul className="text-gray-600 space-y-2 mb-8">
                <li>Tudo do Premium +</li>
                <li>Integração API</li>
                <li>Gestão de frota</li>
                <li>Treinamento personalizado</li>
                <li>Suporte 24/7</li>
              </ul>
              <button className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition duration-300">
                Contato Vendas
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p>&copy; 2024 AquaVision. Revolucionando a comunicação global. Sucesso em 50+ países.</p>
        </div>
      </footer>
    </div>
  );
}