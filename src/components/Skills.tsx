import { Code, Database, Brain, BarChart3 } from 'lucide-react';

export default function Skills() {
  const skills = [
    {
      category: 'Python',
      icon: Code,
      items: ['Core Python', 'Object-Oriented Programming', 'Async/Await', 'Decorators', 'Context Managers'],
      color: 'bg-himalayan-blue'
    },
    {
      category: 'Data Processing',
      icon: Database,
      items: ['NumPy Arrays', 'Pandas DataFrames', 'Data Cleaning', 'Feature Engineering', 'ETL Pipelines'],
      color: 'bg-nepal-crimson'
    },
    {
      category: 'Machine Learning',
      icon: Brain,
      items: ['Scikit-learn', 'TensorFlow', 'PyTorch', 'Model Evaluation', 'Hyperparameter Tuning'],
      color: 'bg-evergreen'
    },
    {
      category: 'Data Visualization',
      icon: BarChart3,
      items: ['Matplotlib', 'Seaborn', 'Plotly', 'Statistical Analysis', 'Dashboard Creation'],
      color: 'bg-sunset-gold'
    }
  ];

  return (
    <section id="skills" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-charcoal-gray mb-12">
          Technical Skills
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skills.map((skill) => {
            const Icon = skill.icon;
            return (
              <div
                key={skill.category}
                className="bg-light-ivory p-6 rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className={`${skill.color} w-16 h-16 rounded-full flex items-center justify-center mb-4`}>
                  <Icon className="text-white" size={28} />
                </div>
                <h3 className="text-2xl font-bold text-charcoal-gray mb-4">
                  {skill.category}
                </h3>
                <ul className="space-y-2">
                  {skill.items.map((item) => (
                    <li key={item} className="text-gray-700 flex items-center">
                      <span className="w-2 h-2 bg-sunset-gold rounded-full mr-3"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
