const faqs = [
  { question: "Question one?", answer: "Answer to the first question." },
  { question: "Question two?", answer: "Answer to the second question." },
  { question: "Question three?", answer: "Answer to the third question." },
];

export function Faq() {
  return (
    <section className="mx-auto max-w-2xl py-16">
      <h2 className="mb-8 text-center text-3xl font-semibold">
        Frequently asked questions
      </h2>
      <div className="divide-y rounded-lg border">
        {faqs.map((item) => (
          <details key={item.question} className="p-4">
            <summary className="cursor-pointer font-medium">
              {item.question}
            </summary>
            <p className="mt-2 text-sm text-muted-foreground">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
