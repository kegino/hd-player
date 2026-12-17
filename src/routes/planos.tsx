import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { PlanCard, PLANS } from "@/components/PlanCard";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";

const TITLE = "Planos HD Player — Planos de Acesso a partir de R$35/mês";
const DESCRIPTION =
  "Confira os planos do HD Player: mensal R$35, trimestral R$100, semestral R$170 e anual R$300. Mais de 30.000 canais, 4K, filmes, séries e futebol sem travar.";

export const Route = createFileRoute("/planos")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/planos" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "OfferCatalog",
          name: "Planos HD Player",
          url: `${SITE_URL}/planos`,
          itemListElement: PLANS.map((p, i) => ({
            "@type": "Offer",
            position: i + 1,
            name: `HD Player ${p.name}`,
            price: p.price.replace("R$", ""),
            priceCurrency: "BRL",
            availability: "https://schema.org/InStock",
            url: `${SITE_URL}/planos`,
          })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Planos", item: `${SITE_URL}/planos` },
          ],
        }),
      },
    ],
  }),
  component: PlanosPage,
});

function PlanosPage() {
  return (
    <div className="pt-24">
      <div className="container-page py-14">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Planos" }]} />
      </div>
      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Planos HD Player"
          title={<>Escolha o plano ideal <span className="gradient-text">para sua TV</span></>}
          description="O catálogo e os recursos são completos em todos os planos — você escolhe o período de assinatura com o maior desconto."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PLANS.map((p) => (
            <PlanCard key={p.id} plan={p} />
          ))}
        </div>

        <div className="mt-16 glass-card rounded-2xl p-8 sm:p-10 text-center max-w-3xl mx-auto">
          <h3 className="font-display text-2xl font-bold">Deseja testar a qualidade antes de assinar?</h3>
          <p className="mt-2 text-muted-foreground text-sm">
            Libere agora mesmo seu teste grátis no WhatsApp e assista canais em 4K e filmes no HD Player sem pagar nada.
          </p>
          <div className="mt-6 flex justify-center">
            <WhatsAppButton keyword="Teste Grátis HD Player Planos" label="Fazer Teste Grátis" variant="whatsapp" size="lg" />
          </div>
        </div>
      </section>
    </div>
  );
}
