import { BookOpen, Zap, Search, Settings, ArrowRight } from 'lucide-react';

const features = [
  {
    title: "Well organized",
    desc: "The transparency of our data will help you make the informed decisions you need to.",
    icon: BookOpen,
  },
  {
    title: "Lightning fast",
    desc: "Our performance optimization ensures quick load times and a smooth user experience.",
    icon: Zap,
  },
  {
    title: "Powerful search",
    desc: "Our search functionality helps users find information quickly and easily.",
    icon: Search,
  },
  {
    title: "Very customized",
    desc: "Tailor the documentation to fit your brand and project needs with ease.",
    icon: Settings,
  },
];

export default function Features() {
  return (
    <section className="py-24 px-6 bg-black">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold tracking-tighter mb-4">
            Powerful features <br />
            <span className="text-zinc-600">for documentations</span>
          </h2>
          <p className="text-zinc-400">Explore the tools and design choices that make documentation efficient.</p>
        </div>

        {/* Grid Kartu */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((item, index) => (
            <div 
              key={index} 
              className="group p-8 border border-zinc-800 rounded-3xl bg-[#0a0a0a] hover:border-zinc-700 transition-all flex flex-col justify-between h-full"
            >
              <div>
                <item.icon className="w-8 h-8 mb-6 text-zinc-400" />
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-zinc-500 text-sm leading-relaxed mb-8">{item.desc}</p>
              </div>
              <ArrowRight className="w-5 h-5 text-zinc-600 group-hover:text-white group-hover:translate-x-2 transition-all" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}