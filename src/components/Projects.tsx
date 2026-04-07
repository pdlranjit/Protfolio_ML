import { ExternalLink, Github } from 'lucide-react';

export default function Projects() {
  const projects = [
    {
      title: 'FIFA Predictions - Points Prediction',
      description: 'Developed a machine learning model to predict FIFA player points using historical performance data. Applied comprehensive feature engineering with Pandas and achieved high accuracy using ensemble methods.',
      tech: ['Python', 'Pandas', 'Scikit-learn', 'XGBoost'],
      github: '#',
      demo: '#'
    },
    {
      title: 'Decision Tree Model Implementation',
      description: 'Built a robust decision tree classifier from scratch and optimized it for various datasets. Implemented pruning techniques, cross-validation, and feature importance analysis with Pandas and NumPy.',
      tech: ['Python', 'NumPy', 'Pandas', 'Scikit-learn'],
      github: '#',
      demo: '#'
    },
    {
      title: 'Linear Regression Model',
      description: 'Created a comprehensive linear regression system with advanced techniques including regularization, feature scaling, and diagnostic analysis. Utilized NumPy for efficient matrix operations and Pandas for data preprocessing.',
      tech: ['Python', 'NumPy', 'Pandas', 'Scikit-learn'],
      github: '#',
      demo: '#'
    },
    {
      title: 'Image Classification System',
      description: 'Implemented a CNN-based image classifier achieving 95% accuracy on custom dataset. Utilized NumPy for efficient image preprocessing and augmentation.',
      tech: ['Python', 'NumPy', 'PyTorch', 'OpenCV'],
      github: '#',
      demo: '#'
    },
    {
      title: 'Recommendation Engine',
      description: 'Built a collaborative filtering recommendation system processing millions of user interactions. Optimized matrix operations with NumPy for fast predictions.',
      tech: ['Python', 'NumPy', 'Pandas', 'Scikit-learn'],
      github: '#',
      demo: '#'
    },
    {
      title: 'Fraud Detection System',
      description: 'Designed an anomaly detection system using unsupervised learning to identify fraudulent transactions. Achieved 98% precision with minimal false positives.',
      tech: ['Python', 'Pandas', 'Scikit-learn', 'Isolation Forest'],
      github: '#',
      demo: '#'
    }
  ];

  return (
    <section id="projects" className="py-20 bg-light-ivory">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-charcoal-gray mb-12">
          Featured Projects
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.title}
              className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="p-6">
                <h3 className="text-2xl font-bold text-charcoal-gray mb-3">
                  {project.title}
                </h3>
                <p className="text-gray-700 mb-4 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="bg-light-ivory px-3 py-1 rounded-full text-sm font-medium text-charcoal-gray"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex space-x-4">
                  <a
                    href={project.github}
                    className="flex items-center text-himalayan-blue hover:text-sunset-gold transition-colors duration-300"
                  >
                    <Github size={20} className="mr-2" />
                    Code
                  </a>
                  <a
                    href={project.demo}
                    className="flex items-center text-evergreen hover:text-sunset-gold transition-colors duration-300"
                  >
                    <ExternalLink size={20} className="mr-2" />
                    Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
