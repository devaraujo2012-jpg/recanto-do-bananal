import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  BedDouble,
  Check,
  Clock3,
  Coffee,
  MapPin,
  Menu as MenuIcon,
  MessageCircle,
  Navigation,
  Phone,
  CookingPot,
  ShoppingBag,
  Sparkles,
  UtensilsCrossed,
  X,
} from "lucide-react";
import { useState } from "react";
import { z } from "zod";

import porcaoAsset from "@/assets/porcao-comida-caseira.webp.asset.json";
import pratoAsset from "@/assets/prato-caseiro.webp.asset.json";
import quartoAsset from "@/assets/quarto-hotel.webp.asset.json";
import logoAsset from "@/assets/recanto-do-bananal-logo.jpg.asset.json";
import salaoAsset from "@/assets/salao-restaurante.webp.asset.json";

const WHATSAPP_NUMBER = "5531991247460";
const MAPS_URL = "https://www.google.com/maps/search/?api=1&query=-19.6431624,-42.9208226";

const whatsappUrl = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

const navItems = [
  { label: "Restaurante", href: "#restaurante" },
  { label: "Cardápio", href: "#cardapio" },
  { label: "Lanchonete", href: "#lanchonete" },
  { label: "Hotel", href: "#hospedagem" },
  { label: "Como chegar", href: "#visite" },
];

const categories = ["Todos", "Pratos", "Porções", "Bebidas"] as const;
type MenuCategory = (typeof categories)[number];

type MenuItem = {
  name: string;
  description: string;
  price: string;
  category: Exclude<MenuCategory, "Todos">;
  tag?: string;
};

const menuItems: MenuItem[] = [
  {
    name: "Prato do Recanto",
    description: "Arroz soltinho, feijão temperado, carne assada, couve e farofa.",
    price: "R$ 32",
    category: "Pratos",
    tag: "Sugestão da casa",
  },
  {
    name: "Frango com quiabo",
    description: "Frango caipira, quiabo, arroz, feijão e salada fresca.",
    price: "R$ 30",
    category: "Pratos",
  },
  {
    name: "Feijoada da casa",
    description: "Feijoada completa com arroz, couve, farofa e laranja.",
    price: "R$ 35",
    category: "Pratos",
  },
  {
    name: "Frango com polenta",
    description: "Porção de frango dourado com polenta frita e salada.",
    price: "R$ 28",
    category: "Porções",
    tag: "Para compartilhar",
  },
  {
    name: "Linguiça acebolada",
    description: "Porção de linguiça acebolada com pão e vinagrete.",
    price: "R$ 26",
    category: "Porções",
  },
  {
    name: "Batata rústica",
    description: "Porção individual de batatas douradas com tempero da casa.",
    price: "R$ 18",
    category: "Porções",
  },
  {
    name: "Suco natural",
    description: "Laranja, limão ou abacaxi. Consulte os sabores do dia.",
    price: "R$ 8",
    category: "Bebidas",
  },
  {
    name: "Café coado",
    description: "Aquele café quentinho para acompanhar a sua pausa.",
    price: "R$ 5",
    category: "Bebidas",
  },
];

export const Route = createFileRoute("/")({
  validateSearch: z.object({ categoria: z.string().optional() }),
  head: () => ({
    meta: [
      { title: "Recanto do Bananal | Restaurante, Lanchonete e Hotel" },
      {
        name: "description",
        content:
          "Comida caseira, porções e hospedagem na BR-381, em Antônio Dias, MG. Peça pelo WhatsApp e faça sua parada no Recanto do Bananal.",
      },
      {
        property: "og:title",
        content: "Recanto do Bananal | Restaurante, Lanchonete e Hotel",
      },
      {
        property: "og:description",
        content:
          "Sabor de casa, porções e descanso na BR-381. Refeição no local e para viagem, em Antônio Dias, MG.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const activeCategory = categories.find((category) => category === search.categoria) ?? "Todos";
  const visibleItems =
    activeCategory === "Todos"
      ? menuItems
      : menuItems.filter((item) => item.category === activeCategory);

  const selectCategory = (category: MenuCategory) => {
    void navigate({
      to: ".",
      search: { categoria: category === "Todos" ? undefined : category },
    });
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-background">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-border/70 bg-background/90 backdrop-blur-lg">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
          <a href="#inicio" className="flex min-w-0 items-center gap-3">
            <img
              src={logoAsset.url}
              alt="Logo Recanto do Bananal"
              className="h-13 w-13 shrink-0 rounded-xl border border-primary/30 object-cover shadow-sm"
            />
            <div className="min-w-0">
              <p className="truncate font-display text-lg font-bold leading-tight text-secondary">
                Recanto do Bananal
              </p>
              <p className="hidden text-[0.65rem] font-bold uppercase tracking-[0.16em] text-muted-foreground sm:block">
                Restaurante • Lanchonete • Hotel
              </p>
            </div>
          </a>

          <nav className="hidden items-center gap-6 lg:flex" aria-label="Navegação principal">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-semibold text-muted-foreground transition-colors hover:text-secondary"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={whatsappUrl("Olá! Gostaria de fazer um pedido no Recanto do Bananal.")}
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground shadow-md transition hover:-translate-y-0.5 hover:bg-primary/90 sm:inline-flex"
            >
              <MessageCircle className="h-4 w-4" />
              Pedir agora
            </a>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-secondary lg:hidden"
              aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
              aria-expanded={isMenuOpen}
              aria-controls="menu-mobile"
              onClick={() => setIsMenuOpen((open) => !open)}
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {isMenuOpen ? (
          <nav
            id="menu-mobile"
            className="border-t border-border bg-background px-5 py-5 lg:hidden"
            aria-label="Navegação para celular"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-2">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="rounded-xl px-4 py-3 font-semibold text-secondary transition-colors hover:bg-accent"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={whatsappUrl("Olá! Gostaria de fazer um pedido no Recanto do Bananal.")}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 font-bold text-primary-foreground"
              >
                <MessageCircle className="h-4 w-4" />
                Pedir pelo WhatsApp
              </a>
            </div>
          </nav>
        ) : null}
      </header>

      <main>
        <section
          id="inicio"
          className="relative overflow-hidden pb-20 pt-32 sm:pt-36 lg:pb-28 lg:pt-40"
        >
          <div
            aria-hidden="true"
            className="absolute -right-24 top-24 h-80 w-80 rounded-full bg-primary/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-accent/60 blur-3xl"
          />
          <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.02fr_0.98fr]">
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-accent/45 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-secondary">
                <MapPin className="h-4 w-4" />
                BR-381 • Antônio Dias, MG
              </div>
              <h1 className="mt-6 max-w-2xl font-display text-5xl font-bold leading-[1.02] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
                Sabor de casa.
                <span className="mt-2 block text-secondary">Descanso de verdade.</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
                Comida caseira, opções para viagem e hospedagem para transformar a sua parada na
                estrada em um momento gostoso.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={whatsappUrl("Olá! Gostaria de fazer um pedido no Recanto do Bananal.")}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 font-bold text-primary-foreground shadow-lg transition hover:-translate-y-0.5 hover:bg-primary/90"
                >
                  <MessageCircle className="h-5 w-5" />
                  Pedir pelo WhatsApp
                </a>
                <a
                  href="#cardapio"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-secondary/20 bg-card px-6 py-3.5 font-bold text-secondary transition hover:-translate-y-0.5 hover:bg-accent"
                >
                  Ver o cardápio
                  <ArrowRight className="h-5 w-5" />
                </a>
              </div>
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-muted-foreground">
                <span className="inline-flex items-center gap-2">
                  <UtensilsCrossed className="h-4 w-4 text-secondary" />
                  Refeição no local
                </span>
                <span className="inline-flex items-center gap-2">
                  <ShoppingBag className="h-4 w-4 text-secondary" />
                  Para viagem
                </span>
                <span className="inline-flex items-center gap-2">
                  <Clock3 className="h-4 w-4 text-secondary" />
                  Até 23h
                </span>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-lg animate-in fade-in slide-in-from-right-6 duration-700 lg:mx-0">
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-[11rem_11rem_2.5rem_2.5rem] border border-primary/35"
              />
              <img
                src={pratoAsset.url}
                alt="Prato caseiro com arroz, feijão, carne assada, couve e farofa"
                fetchPriority="high"
                className="h-[520px] w-full rounded-[10rem_10rem_2rem_2rem] object-cover shadow-2xl sm:h-[600px]"
              />
              <div className="absolute -bottom-6 left-4 flex items-center gap-3 rounded-2xl border border-border bg-card p-4 shadow-xl sm:left-8">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/20 text-secondary">
                  <Clock3 className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">
                    Funcionamento
                  </p>
                  <p className="font-display text-lg font-bold text-secondary">Aberto até 23h</p>
                </div>
              </div>
              <div className="absolute -right-3 top-8 hidden rounded-2xl bg-secondary px-5 py-4 text-secondary-foreground shadow-xl sm:block">
                <p className="text-xs uppercase tracking-[0.16em] text-secondary-foreground/70">
                  Por pessoa
                </p>
                <p className="font-display text-2xl font-bold">R$ 20–40</p>
              </div>
            </div>
          </div>
        </section>

        <section
          className="bg-secondary text-secondary-foreground"
          aria-label="Especialidades do Recanto"
        >
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-10 gap-y-4 px-5 py-5 text-xs font-bold uppercase tracking-[0.16em] sm:text-sm">
            <span className="inline-flex items-center gap-2">
              <UtensilsCrossed className="h-4 w-4 text-primary" />
              Comida caseira
            </span>
            <span className="inline-flex items-center gap-2">
              <CookingPot className="h-4 w-4 text-primary" />
              Lanches
            </span>
            <span className="inline-flex items-center gap-2">
              <BedDouble className="h-4 w-4 text-primary" />
              Hospedagem
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-primary" />
              Na BR-381
            </span>
          </div>
        </section>

        <section id="restaurante" className="scroll-mt-24 py-20 sm:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
            <div className="relative">
              <img
                src={salaoAsset.url}
                alt="Salão acolhedor com mesas de madeira e luz natural"
                loading="lazy"
                className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-xl"
              />
              <div className="absolute -bottom-5 right-5 flex items-center gap-3 rounded-2xl bg-primary px-5 py-4 text-primary-foreground shadow-xl">
                <UtensilsCrossed className="h-6 w-6" />
                <span className="font-display text-lg font-bold">Comida que abraça</span>
              </div>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-secondary/70">
                O restaurante
              </p>
              <h2 className="mt-3 font-display text-4xl font-bold leading-tight text-foreground sm:text-5xl">
                A parada gostosa que a estrada pede.
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
                No Recanto do Bananal, cada refeição é um convite para desacelerar. Um ambiente
                acolhedor, sabores familiares e aquele cuidado que faz a gente querer voltar.
              </p>
              <ul className="mt-7 space-y-4">
                {[
                  "Refeição no local, com conforto e tranquilidade",
                  "Pedidos para viagem pelo WhatsApp",
                  "Funcionamento até 23h",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 font-medium text-foreground">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/20 text-secondary">
                      <Check className="h-4 w-4" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <a
                href={whatsappUrl("Olá! Gostaria de saber as opções de refeição de hoje.")}
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-secondary px-6 py-3 font-bold text-secondary-foreground transition hover:-translate-y-0.5 hover:bg-secondary/90"
              >
                Consultar opções de hoje
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>

        <section id="cardapio" className="scroll-mt-24 bg-muted/60 py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-secondary/70">
                <Sparkles className="h-4 w-4" />
                Sabores do Recanto
              </div>
              <h2 className="mt-3 font-display text-4xl font-bold text-foreground sm:text-5xl">
                O que tem de bom
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Escolha uma categoria e monte a sua próxima parada.
              </p>
            </div>

            <div
              className="mt-8 flex flex-wrap justify-center gap-2"
              role="group"
              aria-label="Filtrar cardápio"
            >
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  aria-pressed={activeCategory === category}
                  onClick={() => selectCategory(category)}
                  className={`rounded-full px-5 py-2.5 text-sm font-bold transition ${
                    activeCategory === category
                      ? "bg-secondary text-secondary-foreground shadow-md"
                      : "border border-border bg-card text-secondary hover:bg-accent"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="mt-10 grid gap-4 md:grid-cols-2" aria-live="polite">
              {visibleItems.map((item) => (
                <article
                  key={item.name}
                  className="group rounded-2xl border border-border bg-card p-6 transition duration-300 hover:-translate-y-1 hover:border-primary/60 hover:shadow-xl"
                >
                  {item.tag ? (
                    <span className="mb-3 inline-flex rounded-full bg-primary/20 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.14em] text-secondary">
                      {item.tag}
                    </span>
                  ) : null}
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display text-2xl font-bold text-foreground">{item.name}</h3>
                    <p className="shrink-0 font-display text-xl font-bold text-secondary">
                      {item.price}
                    </p>
                  </div>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{item.description}</p>
                </article>
              ))}
            </div>

            <div className="mx-auto mt-8 max-w-3xl rounded-2xl border border-primary/30 bg-accent/45 p-4 text-center text-sm leading-relaxed text-muted-foreground">
              Itens e valores do cardápio são exemplos para esta proposta. Confirme disponibilidade
              e preços pelo WhatsApp.
            </div>

            <div className="mt-8 text-center">
              <a
                href={whatsappUrl("Olá! Gostaria de consultar o cardápio e fazer um pedido.")}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-bold text-primary-foreground shadow-lg transition hover:-translate-y-0.5 hover:bg-primary/90"
              >
                <MessageCircle className="h-5 w-5" />
                Fazer meu pedido
              </a>
            </div>
          </div>
        </section>

        <section
          id="lanchonete"
          className="scroll-mt-24 bg-secondary py-20 text-secondary-foreground sm:py-28"
        >
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
                A lanchonete
              </p>
              <h2 className="mt-3 font-display text-4xl font-bold leading-tight sm:text-5xl">
                Comida caseira que dá vontade de parar.
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-secondary-foreground/75">
                Para uma fome rápida ou uma pausa sem pressa, a lanchonete do Recanto tem comida
                caseira para deixar a viagem ainda mais gostosa.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-secondary-foreground/15 px-4 py-2 text-sm font-semibold">
                  <CookingPot className="h-4 w-4 text-primary" />
                  Comida caseira
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-secondary-foreground/15 px-4 py-2 text-sm font-semibold">
                  <ShoppingBag className="h-4 w-4 text-primary" />
                  Para viagem
                </span>
              </div>
              <a
                href={whatsappUrl("Olá! Gostaria de pedir comida caseira para viagem.")}
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 font-bold text-primary-foreground transition hover:-translate-y-0.5 hover:bg-primary/90"
              >
                Pedir comida caseira
                <ArrowRight className="h-5 w-5" />
              </a>
            </div>
            <div className="relative">
              <img
                src={porcaoAsset.url}
                alt="Porção de frango dourado com polenta frita, arroz, feijão e salada"
                loading="lazy"
                className="aspect-[4/3] w-full rounded-[2rem] border border-secondary-foreground/10 object-cover shadow-2xl"
              />
              <div className="absolute -bottom-5 left-5 rounded-2xl bg-background px-5 py-4 text-foreground shadow-xl">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">
                  Peça e leve
                </p>
                <p className="font-display text-lg font-bold text-secondary">
                  Sabor de casa, do seu jeito
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="hospedagem" className="scroll-mt-24 py-20 sm:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
            <div className="relative order-2 lg:order-1">
              <img
                src={quartoAsset.url}
                alt="Quarto de hotel aconchegante com cama branca e manta mostarda"
                loading="lazy"
                className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-xl"
              />
              <div className="absolute -top-5 left-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-xl">
                <BedDouble className="h-8 w-8" />
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-secondary/70">
                O hotel
              </p>
              <h2 className="mt-3 font-display text-4xl font-bold leading-tight text-foreground sm:text-5xl">
                Depois da estrada, um descanso tranquilo.
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
                O Recanto também recebe quem precisa pernoitar. Fale com a equipe para consultar
                acomodações, disponibilidade e diárias.
              </p>
              <ul className="mt-7 space-y-4">
                {[
                  "Hospedagem para a sua pausa na BR-381",
                  "Consulta de disponibilidade pelo WhatsApp",
                  "Atendimento direto com a equipe",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 font-medium text-foreground">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/20 text-secondary">
                      <Check className="h-4 w-4" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <a
                href={whatsappUrl("Olá! Gostaria de consultar disponibilidade e diárias do hotel.")}
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-secondary px-6 py-3.5 font-bold text-secondary-foreground transition hover:-translate-y-0.5 hover:bg-secondary/90"
              >
                <BedDouble className="h-5 w-5" />
                Consultar hospedagem
              </a>
            </div>
          </div>
        </section>

        <section id="visite" className="scroll-mt-24 bg-muted/60 py-20 sm:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
            <div className="overflow-hidden rounded-[2rem] border border-border bg-card shadow-xl">
              <iframe
                title="Mapa do Recanto do Bananal em Antônio Dias"
                src="https://www.google.com/maps?q=-19.6431624,-42.9208226&z=15&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[420px] w-full border-0"
              />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-secondary/70">
                Visite o Recanto
              </p>
              <h2 className="mt-3 font-display text-4xl font-bold leading-tight text-foreground sm:text-5xl">
                Seu próximo recanto fica aqui.
              </h2>
              <div className="mt-7 space-y-5">
                <div className="flex gap-4">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-secondary" />
                  <div>
                    <h3 className="font-bold text-foreground">Endereço</h3>
                    <address className="mt-1 not-italic leading-relaxed text-muted-foreground">
                      BR-381, 283 - Antônio Dias, MG, 35177-000
                    </address>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Plus Code: 95G6+4V Antônio Dias, MG
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Clock3 className="mt-1 h-5 w-5 shrink-0 text-secondary" />
                  <div>
                    <h3 className="font-bold text-foreground">Funcionamento</h3>
                    <p className="mt-1 text-muted-foreground">Fecha às 23:00</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Confirme horários especiais pelo WhatsApp.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Phone className="mt-1 h-5 w-5 shrink-0 text-secondary" />
                  <div>
                    <h3 className="font-bold text-foreground">Telefone e WhatsApp</h3>
                    <a
                      href="tel:+5531991247460"
                      className="mt-1 block text-muted-foreground transition-colors hover:text-secondary"
                    >
                      (31) 99124-7460
                    </a>
                  </div>
                </div>
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 font-bold text-primary-foreground transition hover:-translate-y-0.5 hover:bg-primary/90"
                >
                  <Navigation className="h-5 w-5" />
                  Traçar rota
                </a>
                <a
                  href={whatsappUrl("Olá! Preciso de mais informações sobre o Recanto do Bananal.")}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-secondary/20 bg-card px-6 py-3.5 font-bold text-secondary transition hover:bg-accent"
                >
                  <MessageCircle className="h-5 w-5" />
                  Falar com a equipe
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-secondary text-secondary-foreground">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 sm:px-8 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
          <div>
            <div className="flex items-center gap-3">
              <img
                src={logoAsset.url}
                alt="Logo Recanto do Bananal"
                className="h-16 w-16 rounded-xl object-cover"
              />
              <div>
                <p className="font-display text-xl font-bold">Recanto do Bananal</p>
                <p className="text-xs uppercase tracking-[0.16em] text-secondary-foreground/65">
                  Restaurante • Lanchonete • Hotel
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm leading-relaxed text-secondary-foreground/70">
              Sabor de casa e descanso de verdade na BR-381, em Antônio Dias, MG.
            </p>
          </div>
          <div>
            <h3 className="font-bold text-primary">Navegue</h3>
            <div className="mt-4 flex flex-col gap-2 text-sm text-secondary-foreground/75">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="transition-colors hover:text-primary"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-bold text-primary">Contato</h3>
            <div className="mt-4 space-y-3 text-sm text-secondary-foreground/75">
              <a
                href="tel:+5531991247460"
                className="flex items-center gap-2 transition-colors hover:text-primary"
              >
                <Phone className="h-4 w-4" />
                (31) 99124-7460
              </a>
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                BR-381, 283 - Antônio Dias, MG
              </p>
              <p className="flex items-center gap-2">
                <Coffee className="h-4 w-4" />
                Até 23h
              </p>
            </div>
          </div>
        </div>
        <div className="border-t border-secondary-foreground/10 px-5 py-5 text-center text-xs text-secondary-foreground/55">
          © Recanto do Bananal. Todos os direitos reservados.
        </div>
      </footer>

      <a
        href={whatsappUrl("Olá! Gostaria de falar com o Recanto do Bananal.")}
        target="_blank"
        rel="noreferrer"
        aria-label="Conversar com o Recanto do Bananal no WhatsApp"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-3 font-bold text-primary-foreground shadow-2xl transition hover:-translate-y-1 hover:bg-primary/90"
      >
        <MessageCircle className="h-6 w-6" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </div>
  );
}
