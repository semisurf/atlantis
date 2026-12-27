const steps = [
  { title: "Step one", description: "Describe the first step." },
  { title: "Step two", description: "Describe the second step." },
  { title: "Step three", description: "Describe the third step." },
];

export function HowItWorks() {
  return (
    <section className="py-16">
      <h2 className="mb-10 text-center text-3xl font-semibold">How it works</h2>
      <ol className="grid gap-6 sm:grid-cols-3">
        {steps.map((step, index) => (
          <li key={step.title} className="rounded-lg border p-6">
            <span className="text-sm text-muted-foreground">{index + 1}</span>
            <h3 className="mt-2 text-lg font-medium">{step.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              {step.description}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
