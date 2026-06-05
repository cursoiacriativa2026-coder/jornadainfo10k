import { useState, useEffect } from 'react';
import {
  ChevronDown,
  Check,
  Star,
  Clock,
  Shield,
  Target,
  MessageCircle,
} from 'lucide-react';

const App = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 2,
    hours: 14,
    minutes: 32,
    seconds: 15,
  });

  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        let { days, hours, minutes, seconds } = prev;
        seconds -= 1;

        if (seconds < 0) {
          seconds = 59;
          minutes -= 1;
        }
        if (minutes < 0) {
          minutes = 59;
          hours -= 1;
        }
        if (hours < 0) {
          hours = 23;
          days -= 1;
        }
        if (days < 0) {
          days = 2;
          hours = 14;
          minutes = 32;
          seconds = 15;
        }

        return { days, hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const paymentLink = 'https://pay.kirvano.com/48cd086c-d8d8-4e66-8afb-759a63c1df2c';
  const whatsappLink = 'https://wa.me/5549991287685?text=Quero%20saber%20mais%20sobre%20o%20curso%20de%20inform%C3%A1tica';

  const modules = [
    {
      title: 'Módulo 1 - Boas Vendas',
      items: [
        'FERRAMENTAS NECESSÁRIAS',
        'Conhecendo as partes do computador',
        'Conhecendo as partes do computador Parte 2',
        'Conhecendo as partes de um Notebook',
        'Como Baixar o Programa Torrent',
        'Como baixar a Imagem do Windows 7',
        'Como Baixar a Imagem do Windows 10',
        'Como Baixar a Imagem do Windows 11',
        'Criando uma Conta de Usuário para o Windows 10/11',
        'Como Desativar a Hibernação do Windows',
        'Instalando Vários programas com o site NINITE.com',
        'Instalando o Programa Windows CARE v@',
        'Otimização do Sistema Windows PARTE1',
        'Otimização do Sistema Windows PARTE2',
        'Otimização do Sistema Windows PARTE3',
        'Como Baixar RUFUS e criar pendrive WINDOWS 7',
      ],
    },
    {
      title: 'Módulo 2 – Dominando a Formatação e Otimização do Sistema',
      items: [
        'Como Baixar RUFUS e criar pendrive WINDOWS 7',
        'Criando um Pendrive com o Windows 10',
        'Criando um Pendrive com Windows 11',
        'Como Baixar a Imagem do Windows 11',
        'Criando uma Conta de Usuário para o Windows 10/11',
        'INSTALANDO UM SSD DE 960GB EM UM NOTEBOOK LENOVO',
        'COMO ABRIR UM NOTEBOOK POSITIVO PARA INSTALAR UM SSD',
        'Instalando Windows 11 e Passando os Dados do Cliente',
        'Instalando Pacote Office 2013 e Ativando. Parte 1',
        'Instalando Pacote Office 2013 e Ativando. Parte 2',
        'Instalando Vários programas com o site NINITE.com',
        'Otimização do Sistema Windows PARTE1',
        'Otimização do Sistema Windows PARTE2',
        'Otimização do Sistema Windows PARTE3',
      ],
    },
    {
      title: 'Bônus',
      items: [
        'Como Criar uma Logo, Campanha no Facebook, Ordem de Serviços e Programas',
        'Como Quebrar a Senha do Windows 7, 10 e 11',
        'Manutenção Preventiva - Limpeza interna Ventoinhas',
      ],
    },
  ];

  const benefits = [
    'Método passo a passo',
    'Para iniciantes',
    'Acesso imediato',
    'Suporte via WhatsApp',
    'Garantia de 7 dias',
  ];


  const faqs = [
    {
      question: 'É para iniciantes?',
      answer:
        'Sim. O curso foi criado para quem está começando do zero. Você aprenderá tudo desde os fundamentos até técnicas avançadas de formatação.',
    },
    {
      question: 'Preciso ter experiência?',
      answer:
        'Não. Este curso é 100% focado em iniciantes. Não é necessário qualquer experiência prévia.',
    },
    {
      question: 'Terei suporte?',
      answer:
        'Sim. Você terá acesso ao suporte via WhatsApp para tirar dúvidas e obter orientação durante sua jornada de aprendizado.',
    },
    {
      question: 'Quanto tempo tenho acesso?',
      answer:
        'Você terá acesso ao curso conforme as condições da plataforma. Uma vez adquirido, poderá acessar o conteúdo sempre que desejar.',
    },
    {
      question: 'Posso assistir pelo celular?',
      answer:
        'Sim. O curso é totalmente responsivo e foi otimizado para ser acessado via smartphone, tablet ou computador.',
    },
    {
      question: 'Vou aprender apenas formatação?',
      answer:
        'Não. Você também aprenderá backup, recuperação de dados, otimização de sistemas e estratégias para aumentar seus ganhos cobrando mais pelos seus serviços.',
    },
    {
      question: 'Como recebo acesso?',
      answer:
        'Imediatamente após a confirmação do pagamento, você receberá um link para acessar a plataforma com todo o conteúdo do curso.',
    },
  ];

  const CTA = ({
    label = 'QUERO GARANTIR MINHA VAGA',
    variant = 'primary',
  }: {
    label?: string;
    variant?: 'primary' | 'secondary';
  }) => (
    <a
      href={paymentLink}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-block px-8 py-4 rounded-lg font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg ${
        variant === 'primary'
          ? 'bg-gradient-to-r from-green-500 to-green-600 text-white hover:from-green-600 hover:to-green-700 hover:shadow-xl'
          : 'bg-blue-600 text-white hover:bg-blue-700 hover:shadow-xl'
      }`}
    >
      {label}
    </a>
  );

  return (
    <div className="w-full overflow-hidden bg-white">
      {/* Floating WhatsApp Button */}
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition-all duration-300 hover:scale-110"
        title="Fale conosco no WhatsApp"
      >
        <MessageCircle size={32} />
      </a>

      {/* Sticky CTA Mobile */}
      {scrollY > 500 && (
        <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-white border-t border-gray-200 p-4 shadow-2xl">
          <a
            href={paymentLink}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full bg-gradient-to-r from-green-500 to-green-600 text-white py-3 rounded-lg font-bold text-center hover:from-green-600 hover:to-green-700 transition-all"
          >
            GARANTIR MINHA VAGA
          </a>
        </div>
      )}

      {/* HERO SECTION */}
      <section className="relative min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white pt-20 pb-20 px-4 md:px-8">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
          <div className="absolute top-40 right-0 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse animation-delay-2000"></div>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Urgency Badge */}
            <div className="inline-flex items-center gap-2 bg-orange-500/20 text-orange-300 px-4 py-2 rounded-full border border-orange-500/30">
              <Clock size={16} />
              <span className="text-sm font-semibold">Oferta limitada - Válida por {timeLeft.days}d {timeLeft.hours}h</span>
            </div>

            {/* Headline */}
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight">
                Aprenda uma Habilidade que Pode Gerar Renda Todos os Meses
              </h1>

              <div className="md:hidden overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-2xl backdrop-blur-sm">
                <img
                  src="https://i.ibb.co/ycv6BYZz/foto-menino.png"
                  alt="Aluno em ambiente tecnológico da Jornada Info 10K"
                  className="h-full w-full object-cover"
                />
              </div>

              <p className="text-xl md:text-2xl text-blue-200">
                Formatando Computadores e Notebooks
              </p>
            </div>

            {/* Subheadline */}
            <p className="text-lg text-gray-300 leading-relaxed">
              Mesmo que você esteja começando do zero, descubra como transformar um conhecimento simples e altamente procurado em uma nova fonte de renda prestando serviços de informática.
            </p>

            {/* Benefits List */}
            <div className="space-y-3 py-6">
              {benefits.map((benefit, i) => (
                <div key={i} className="flex items-center gap-3 text-green-400">
                  <Check size={24} className="flex-shrink-0" />
                  <span className="text-lg font-semibold">{benefit}</span>
                </div>
              ))}
            </div>

            {/* Price Section */}
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-lg p-6 space-y-3">
              <p className="text-gray-300">
                De <span className="line-through">R$ 997</span>
              </p>
              <div className="flex items-baseline gap-3">
                <span className="text-5xl font-black text-green-400">R$ 297</span>
                <span className="text-sm text-gray-300">ou até 12x de</span>
                <span className="text-2xl font-bold text-green-400">R$ 30,44</span>
              </div>
            </div>

            {/* CTA Button */}
            <div className="pt-4">
              <CTA />
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center gap-4 text-sm text-gray-300">
              <div className="flex items-center gap-1">
                <Star size={16} className="text-yellow-400 fill-yellow-400" />
                <Star size={16} className="text-yellow-400 fill-yellow-400" />
                <Star size={16} className="text-yellow-400 fill-yellow-400" />
                <Star size={16} className="text-yellow-400 fill-yellow-400" />
                <Star size={16} className="text-yellow-400 fill-yellow-400" />
              </div>
              <span>Avaliação 5/5 - +500 alunos satisfeitos</span>
            </div>
          </div>

          {/* Right - Hero Image */}
          <div className="hidden md:flex items-center justify-center">
            <div className="relative w-full max-w-md rounded-2xl shadow-2xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-sm">
              <img
                src="https://i.ibb.co/ycv6BYZz/foto-menino.png"
                alt="Aluno em ambiente tecnológico da Jornada Info 10K"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Scroll Down Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown size={32} className="text-white/50" />
        </div>
      </section>

      {/* DOR SECTION */}
      <section id="dor" className="py-20 px-4 md:px-8 bg-white">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-black text-slate-900">
              Você Está Cansado de Ver o Dinheiro Acabar Antes do Fim do Mês?
            </h2>
            <div className="h-1 w-24 bg-gradient-to-r from-blue-600 to-green-500 mx-auto rounded-full"></div>
          </div>

          <div className="space-y-6 text-lg text-gray-700">
            <p className="text-xl font-semibold text-slate-900">
              Todos os meses milhares de brasileiros enfrentam os mesmos desafios:
            </p>

            <div className="grid md:grid-cols-2 gap-4">
              {[
                'Salário que não acompanha o custo de vida',
                'Falta de oportunidades para ganhar mais',
                'Dependência de um único emprego',
                'Medo de ficar desempregado',
                'Dificuldade para construir uma renda extra',
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3 p-4 bg-red-50 rounded-lg border border-red-200">
                  <div className="text-red-500 flex-shrink-0 mt-1">✕</div>
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6 space-y-3">
              <p className="font-bold text-blue-900 text-lg">Enquanto isso, a oportunidade está ao seu lado:</p>
              <p className="text-blue-800">
                Computadores e notebooks continuam apresentando problemas diariamente e as pessoas estão dispostas a pagar para resolvê-los. A demanda é real, constante e crescente.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* OPORTUNIDADE SECTION */}
      <section id="oportunidade" className="py-20 px-4 md:px-8 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-black text-slate-900">
              Existe Um Mercado Gigante Procurando Pessoas Com Essa Habilidade
            </h2>
            <div className="h-1 w-24 bg-gradient-to-r from-blue-600 to-green-500 mx-auto rounded-full"></div>
          </div>

          <p className="text-center text-xl text-gray-700 font-semibold">
            Empresas, escritórios, estudantes e usuários domésticos precisam constantemente de:
          </p>

          <div className="grid md:grid-cols-2 gap-4">
            {[
              'Formatação de computadores',
              'Instalação do Windows',
              'Backup de dados',
              'Recuperação de sistemas',
              'Instalação de programas',
              'Atualização de máquinas',
              'Otimização de desempenho',
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4 p-4 bg-white rounded-lg shadow-md border-l-4 border-green-500 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Target size={24} className="text-green-600" />
                </div>
                <span className="font-semibold text-gray-800">{item}</span>
              </div>
            ))}
          </div>

          <div className="bg-green-50 border-2 border-green-200 rounded-lg p-6 space-y-3 mt-8">
            <p className="font-bold text-green-900 text-lg">A maioria dos usuários não sabe resolver esses problemas.</p>
            <p className="text-green-800 text-lg">
              É aí que surge uma excelente oportunidade para quem possui o conhecimento correto. Você será a solução que eles procuram.
            </p>
          </div>
        </div>
      </section>

      {/* AUTORIDADE SECTION */}
      <section id="autoridade" className="py-20 px-4 md:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-slate-900">
              Aprenda Com Quem Atua no Mercado Desde 2004
            </h2>
            <div className="h-1 w-24 bg-gradient-to-r from-blue-600 to-green-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Instructor Info */}
            <div className="space-y-6">
              <div className="w-full max-w-sm mx-auto md:mx-0">
                <div className="w-full aspect-square bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl shadow-xl overflow-hidden">
                  <img 
                    src="/images/menino-jornada-info-10k.png"
                    alt="Especialista Jornada Info 10K trabalhando com hardware em laboratório de informática"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-slate-900">Quem sou eu</h3>
                <div className="space-y-3 text-gray-700">
                  <p>
                    Especialista em manutenção de computadores e notebooks desde 2004.
                  </p>
                  <p>
                    Ao longo da carreira realizei mais de 2.000 formatações e atendi centenas de clientes satisfeitos.
                  </p>
                  <p className="font-semibold text-blue-600">
                    Todo o método ensinado na Jornada Info 10K foi construído com base em experiências reais de mercado. Você aprenderá exatamente o que funciona no dia a dia da profissão.
                  </p>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8 text-center border border-blue-200 hover:shadow-lg transition-shadow">
                <div className="text-5xl font-black text-blue-600 mb-2">20+</div>
                <p className="text-gray-700 font-semibold">Anos de Experiência</p>
              </div>
              <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-8 text-center border border-green-200 hover:shadow-lg transition-shadow">
                <div className="text-5xl font-black text-green-600 mb-2">2000+</div>
                <p className="text-gray-700 font-semibold">Formatações Realizadas</p>
              </div>
              <div className="col-span-2 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-8 text-center border border-purple-200 hover:shadow-lg transition-shadow">
                <div className="text-5xl font-black text-purple-600 mb-2">100%</div>
                <p className="text-gray-700 font-semibold">Método Prático e Comprovado</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* O QUE VOCÊ VAI APRENDER */}
      <section id="modulos" className="py-20 px-4 md:px-8 bg-gradient-to-br from-slate-900 to-blue-900 text-white">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-black">
              O Que Você Vai Aprender
            </h2>
            <p className="text-xl text-blue-200">4 módulos completos com tudo que você precisa saber</p>
            <div className="h-1 w-24 bg-gradient-to-r from-green-400 to-blue-400 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {modules.map((module, i) => (
              <div
                key={i}
                className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-8 hover:border-green-400/50 transition-all hover:shadow-lg hover:shadow-green-500/20"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center font-bold">
                    {i + 1}
                  </div>
                  <h3 className="text-2xl font-bold">{module.title}</h3>
                </div>
                <ul className="space-y-3">
                  {module.items.map((item, j) => (
                    <li key={j} className="flex items-start gap-3 text-gray-200">
                      <Check size={20} className="text-green-400 flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRANSFORMAÇÃO SECTION */}
      <section id="transformacao" className="py-20 px-4 md:px-8 bg-white">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-black text-slate-900">
              Onde Você Está Hoje vs. Onde Pode Chegar
            </h2>
            <div className="h-1 w-24 bg-gradient-to-r from-blue-600 to-green-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Antes */}
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-red-600 mb-6">❌ ANTES</h3>
              <div className="space-y-3">
                {[
                  'Sem renda extra',
                  'Dependendo apenas do salário',
                  'Sem uma habilidade valorizada',
                  'Insegurança financeira',
                  'Ansiedade com contas',
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 bg-red-50 rounded-lg">
                    <div className="text-red-500 font-bold">✕</div>
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Depois */}
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-green-600 mb-6">✅ DEPOIS</h3>
              <div className="space-y-3">
                {[
                  'Prestando serviços para clientes',
                  'Gerando renda extra',
                  'Trabalhando por conta própria',
                  'Possuindo uma habilidade prática',
                  'Construindo uma nova fonte de renda',
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                    <Check size={20} className="text-green-600" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROVA SOCIAL */}
      <section id="depoimentos" className="py-20 px-4 md:px-8 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="max-w-5xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-black text-slate-900">
              Veja o Que Nossos Alunos Estão Dizendo
            </h2>
            <p className="text-xl text-gray-700">Resultados reais de alunos reais</p>
            <div className="h-1 w-24 bg-gradient-to-r from-blue-600 to-green-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Video 1 - Marcio */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="aspect-video bg-black">
                <iframe
                  width="100%"
                  height="100%"
                  src="https://www.youtube.com/embed/n9EyRMzGWTw"
                  title="Depoimento Aluno Marcio"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                ></iframe>
              </div>
              <div className="p-6 space-y-3">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} size={20} className="text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="font-bold text-gray-900">Marcio - Aluno do Curso</p>
              </div>
            </div>

            {/* Video 2 - Giovani */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="aspect-video bg-black">
                <iframe
                  width="100%"
                  height="100%"
                  src="https://www.youtube.com/embed/PvcHNjJHIXg"
                  title="Depoimento Aluno Giovani"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                ></iframe>
              </div>
              <div className="p-6 space-y-3">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} size={20} className="text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="font-bold text-gray-900">Giovani - Aluno do Curso</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 text-center space-y-3">
            <div className="flex justify-center gap-1">
              {[...Array(5)].map((_, j) => (
                <Star key={j} size={24} className="text-yellow-400 fill-yellow-400" />
              ))}
            </div>
            <p className="text-2xl font-bold text-slate-900">Avaliação 5/5 Estrelas</p>
            <p className="text-lg text-gray-700">Mais de 500 alunos satisfeitos com resultados comprovados</p>
          </div>
        </div>
      </section>


      {/* OFERTA SECTION */}
      <section id="oferta" className="py-20 px-4 md:px-8 bg-gradient-to-br from-slate-900 to-blue-900 text-white">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-black">
              Tudo Isso Por Menos do Que Muitas Pessoas Cobram Em Uma Única Formatação
            </h2>
            <div className="h-1 w-24 bg-gradient-to-r from-green-400 to-blue-400 mx-auto rounded-full"></div>
          </div>

            {/* Offer Card */}
          <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md border-2 border-green-400 rounded-2xl p-8 space-y-8">
            {/* Items */}
            <div className="space-y-4">
              {[
                'Curso Jornada Info 10K',
                'Método completo com 4 módulos',
                'Suporte via WhatsApp',
                '4 Bônus exclusivos (valor R$ 297)',
                'Garantia incondicional de 7 dias',
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-lg">
                  <Check size={28} className="text-green-400 flex-shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="h-1 bg-gradient-to-r from-green-400 to-blue-400 rounded-full"></div>

            {/* Price */}
            <div className="space-y-4">
              <div className="text-center">
                <p className="text-gray-300 text-lg">
                  De <span className="line-through">R$ 997</span>
                </p>
                <div className="text-6xl font-black text-green-400 my-3">R$ 297</div>
                <p className="text-gray-300">ou 12x de R$ 30,44</p>
              </div>
            </div>

            {/* CTA */}
            <div className="pt-4">
              <a
                href={paymentLink}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-gradient-to-r from-green-500 to-green-600 text-white py-4 rounded-lg font-black text-lg text-center hover:from-green-600 hover:to-green-700 transition-all hover:shadow-xl shadow-lg"
              >
                QUERO COMPRAR AGORA
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* GARANTIA SECTION */}
      <section id="garantia" className="py-20 px-4 md:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 border-4 border-green-400 rounded-2xl p-8 md:p-12 space-y-6 text-center">
            <Shield size={64} className="text-green-600 mx-auto" />
            <h2 className="text-4xl font-black text-slate-900">
              Garantia Incondicional de 7 Dias
            </h2>
            <p className="text-xl text-gray-700 leading-relaxed">
              Você pode assistir às aulas, conhecer o método e avaliar o conteúdo.
              <br />
              <br />
              Se dentro de 7 dias decidir que o curso não é para você, basta solicitar o reembolso.
              <br />
              <br />
              <span className="font-bold text-green-600">O risco é totalmente nosso.</span>
            </p>
            <p className="text-lg font-semibold text-gray-700">
              Não há perguntas. Não há desculpas. Apenas reembolso total.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section id="faq" className="py-20 px-4 md:px-8 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="max-w-3xl mx-auto space-y-8">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-black text-slate-900">
              Perguntas Frequentes
            </h2>
            <div className="h-1 w-24 bg-gradient-to-r from-blue-600 to-green-500 mx-auto rounded-full"></div>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200 hover:shadow-lg transition-shadow"
              >
                <button
                  onClick={() => setExpandedFaq(expandedFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-6 hover:bg-gray-50 transition-colors"
                >
                  <span className="text-lg font-semibold text-slate-900 text-left">
                    {faq.question}
                  </span>
                  <ChevronDown
                    size={24}
                    className={`text-blue-600 flex-shrink-0 transition-transform ${
                      expandedFaq === i ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {expandedFaq === i && (
                  <div className="px-6 pb-6 text-gray-700 border-t border-gray-200">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA SECTION */}
      <section id="final-cta" className="py-20 px-4 md:px-8 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 left-0 w-96 h-96 bg-green-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-4xl md:text-5xl font-black leading-tight">
            Sua Próxima Fonte de Renda Pode Começar Hoje
          </h2>

          <p className="text-xl text-blue-200">
            Você pode continuar apenas pesquisando oportunidades ou pode começar agora a desenvolver uma habilidade prática que milhares de pessoas precisam todos os dias.
          </p>

          {/* Countdown */}
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-8">
            <p className="text-sm text-gray-300 mb-4">OFERTA VÁLIDA POR:</p>
            <div className="grid grid-cols-4 gap-4">
              {[
                { value: timeLeft.days, label: 'Dias' },
                { value: timeLeft.hours, label: 'Horas' },
                { value: timeLeft.minutes, label: 'Minutos' },
                { value: timeLeft.seconds, label: 'Segundos' },
              ].map((item, i) => (
                <div key={i} className="text-center">
                  <div className="text-3xl font-black text-green-400">
                    {String(item.value).padStart(2, '0')}
                  </div>
                  <p className="text-sm text-gray-300">{item.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-6">
            <a
              href={paymentLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-12 py-5 bg-gradient-to-r from-green-500 to-green-600 text-white font-black text-lg rounded-lg hover:from-green-600 hover:to-green-700 transition-all hover:shadow-xl shadow-lg hover:scale-105"
            >
              SIM, QUERO GARANTIR MINHA VAGA
            </a>
          </div>

          <p className="text-sm text-gray-300">
            Acesso imediato · Suporte via WhatsApp · Garantia de 7 dias
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-900 text-gray-400 py-12 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="space-y-4">
              <h4 className="text-white font-bold">Jornada Info 10K</h4>
              <p className="text-sm">
                Transforme seu conhecimento em renda com o curso mais completo sobre formatação de computadores.
              </p>
            </div>
            <div className="space-y-4">
              <h4 className="text-white font-bold">Links Rápidos</h4>
              <ul className="space-y-2 text-sm">
                <li><button onClick={() => scrollToSection('modulos')} className="hover:text-white transition">O Que Aprenderá</button></li>
                <li><button onClick={() => scrollToSection('autoridade')} className="hover:text-white transition">Sobre o Instrutor</button></li>
                <li><button onClick={() => scrollToSection('faq')} className="hover:text-white transition">FAQ</button></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="text-white font-bold">Informações</h4>
              <ul className="space-y-2 text-sm">
                <li className="hover:text-white transition">Termos de Serviço</li>
                <li className="hover:text-white transition">Política de Privacidade</li>
                <li className="hover:text-white transition">Contato</li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="text-white font-bold">Suporte</h4>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-green-400 hover:text-green-300 transition"
              >
                <MessageCircle size={20} />
                WhatsApp
              </a>
            </div>
          </div>

          <div className="border-t border-gray-700 pt-8 text-center">
            <p className="text-sm">
              © 2024 Jornada Info 10K. Todos os direitos reservados.
            </p>
            <p className="text-xs text-gray-500 mt-2">
              Este site não faz parte do Facebook ou da Meta. É uma página de vendas criada com fins educacionais.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
