import { ReactNode } from 'react';

interface LayoutProps {
  children: ReactNode;
}

export const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-2xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-800 text-center">
            Todo App
          </h1>
          <p className="text-gray-600 text-center mt-2">
            Stay organized and get things done
          </p>
        </div>
      </header>
      
      <main className="max-w-2xl mx-auto px-4 py-8">
        {children}
      </main>
      
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-2xl mx-auto px-4 py-6 text-center text-gray-500">
          <p>Built with React, TypeScript, and Tailwind CSS</p>
        </div>
      </footer>
    </div>
  );
};
