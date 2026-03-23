export default function Services() {
  const services = [
    "Web Development",
    "eCommerce",
    "Business Intelligence",
    "CRM Systems",
    "Product Development",
    "IT Consulting"
  ];

  return (
    <section id="services" className="py-20 text-center">
      <h2 className="text-3xl mb-10">What We Build</h2>
      <div className="flex flex-wrap justify-center gap-6">
        {services.map((s, i) => (
          <div key={i} className="glass p-6 w-60">
            {s}
          </div>
        ))}
      </div>
    </section>
  );
}