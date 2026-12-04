// Placeholder Project detail page route.
export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return (
    <section className="container-page py-12 sm:py-16">
      <h1 className="text-3xl font-bold tracking-tight text-foreground">
        Project: {slug}
      </h1>
    </section>
  );
}
