// src/app/page.tsx
import Image from "next/image";

export default function HomePage() {
  return (
    <main className="bg-gray-50 text-gray-800 min-h-screen">
      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-center md:justify-between p-8 md:p-16 bg-gradient-to-r from-indigo-500 to-purple-600 text-white">
        <div className="md:w-1/2 text-center md:text-left">
          <h1 className="text-5xl font-bold mb-4">munawarsultana</h1>
          <p className="text-xl mb-6">
            Freelance Web Developer | Designer | Creative Problem Solver
          </p>
          <a
            href="#contact"
            className="px-6 py-3 bg-white text-indigo-600 font-semibold rounded-lg shadow hover:bg-gray-100"
          >
            Hire Me
          </a>
        </div>
        <div className="md:w-1/2 mt-8 md:mt-0 flex justify-center">
          <Image
            src="/munawar.jpeg" // اپنی image public فولڈر میں رکھیں
            alt="Your Avatar"
            width={300}
            height={300}
            className="rounded-full border-4 border-white shadow-lg"
          />
        </div>
      </section>

      {/* About Section */}
      <section className="p-8 md:p-16 text-center">
        <h2 className="text-4xl font-bold mb-4">About Me</h2>
        <p className="text-gray-700 max-w-2xl mx-auto">
          I am a passionate web developer with experience in creating modern
          and responsive websites. I specialize in Next.js, Tailwind CSS, and
          creating attractive portfolios that help my clients stand out.
        </p>
      </section>

      {/* Projects / Work Section */}
      <section className="p-8 md:p-16 bg-gray-100 text-center">
        <h2 className="text-4xl font-bold mb-8">My Work</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white rounded-xl shadow p-6">
            <Image
              src="/project1.jpg"
              alt="Project 1"
              width={400}
              height={250}
              className="rounded-lg mb-4"
            />
            <h3 className="text-xl font-semibold mb-2">Project One</h3>
            <p className="text-gray-600">A brief description of your project.</p>
          </div>
          <div className="bg-white rounded-xl shadow p-6">
            <Image
              src="/project2.jpg"
              alt="Project 2"
              width={400}
              height={250}
              className="rounded-lg mb-4"
            />
            <h3 className="text-xl font-semibold mb-2">Project Two</h3>
            <p className="text-gray-600">A brief description of your project.</p>
          </div>
          <div className="bg-white rounded-xl shadow p-6">
            <Image
              src="/project3.jpg"
              alt="Project 3"
              width={400}
              height={250}
              className="rounded-lg mb-4"
            />
            <h3 className="text-xl font-semibold mb-2">Project Three</h3>
            <p className="text-gray-600">A brief description of your project.</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="p-8 md:p-16 text-center">
        <h2 className="text-4xl font-bold mb-4">Contact Me</h2>
        <p className="text-gray-700 mb-6">
          Want to work together? Reach out and let's create something amazing!
        </p>
        <a
          href="mailto:your-email@example.com"
          className="px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow hover:bg-indigo-700"
        >
          Email Me
        </a>
      </section>
    </main>
  );
}
