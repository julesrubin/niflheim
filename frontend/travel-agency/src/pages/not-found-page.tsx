import { Link } from "react-router"

import { Container } from "@/components/layout/container"
import { PageHeading } from "@/components/page-heading"
import { Button } from "@/components/ui/button"

export function NotFoundPage() {
  return (
    <Container className="flex flex-col items-center py-24">
      <title>Page introuvable · ABAD</title>
      <meta name="robots" content="noindex" />
      <PageHeading eyebrow="Erreur 404" title="Destination inconnue" lead="Cette page n'existe pas, ou plus. Les voyages, eux, sont toujours là." />
      <Button asChild variant="travel" size="cta" className="mt-12">
        <Link to="/trips">Voyager !</Link>
      </Button>
    </Container>
  )
}
