import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-himalayan-blue text-white py-8">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm mb-4 md:mb-0">
            © {new Date().getFullYear()} ML Portfolio. All rights reserved.
          </p>
          <p className="text-sm flex items-center">
            Made with <Heart size={16} className="mx-2 text-nepal-crimson" fill="currentColor" /> using React & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
