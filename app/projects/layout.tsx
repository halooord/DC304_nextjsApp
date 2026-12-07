export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section>
      <h2>My Projects Section - bonus points</h2>
      {children}
    </section>
  );
}