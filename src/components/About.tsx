import { Code2, Database, TrendingUp } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 bg-light-ivory">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-charcoal-gray mb-12">
          About Me
        </h2>
        <div className="max-w-4xl mx-auto">
          <p className="text-lg text-charcoal-gray mb-8 leading-relaxed text-center">
            I'm a passionate Machine Learning Engineer specializing in building intelligent systems
            that solve real-world problems. With expertise in Python and its powerful ecosystem,
            I transform complex datasets into actionable insights and predictive models.
          </p>
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="bg-himalayan-blue w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto">
                <Code2 className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-charcoal-gray text-center mb-3">
                Clean Code
              </h3>
              <p className="text-gray-600 text-center">
                Writing maintainable, efficient Python code following best practices and industry standards
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="bg-nepal-crimson w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto">
                <Database className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-charcoal-gray text-center mb-3">
                Data Analysis
              </h3>
              <p className="text-gray-600 text-center">
                Expert in data manipulation and analysis using NumPy and Pandas for insightful discoveries
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="bg-evergreen w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto">
                <TrendingUp className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-charcoal-gray text-center mb-3">
                ML Models
              </h3>
              <p className="text-gray-600 text-center">
                Developing and deploying machine learning models that drive business value and innovation
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
