import Image from "next/image";
import NavBar from "../components/NavBar";
import UserCard from "../components/UserCard";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <NavBar />
      <main className="max-w-6xl mx-auto p-4 sm:p-6 lg:p-8 space-y-12">
        {/* Hero Section */}
        <section className="text-center py-8 lg:py-16">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-gray-800 leading-tight">
            Welcome to <span className="text-blue-600">Our Platform</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
            A modern Next.js application featuring user authentication, responsive design, 
            and beautiful component architecture. Built for the modern web.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg transition-colors duration-200 shadow-md">
              Get Started
            </button>
            <button className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50 font-semibold px-8 py-3 rounded-lg transition-colors duration-200">
              Learn More
            </button>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4">
              Key Features
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Explore the powerful features that make our platform stand out
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-blue-600 text-xl">🚀</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Fast Performance</h3>
              <p className="text-gray-600">Built with Next.js for optimal speed and SEO</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-green-600 text-xl">📱</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Responsive Design</h3>
              <p className="text-gray-600">Perfect experience across all devices</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-purple-600 text-xl">🔒</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Secure Authentication</h3>
              <p className="text-gray-600">Advanced form validation and security</p>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4">
              Meet Our Team
            </h2>
            <p className="text-gray-600">
              The talented individuals behind our success
            </p>
          </div>
          <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            <UserCard name="Alice Johnson" email="alice@example.com" />
            <UserCard name="Bob Smith" email="bob@example.com" />
            <UserCard name="Charlie Brown" email="charlie@example.com" />
          </div>
        </section>
      </main>
    </div>
  );
}
