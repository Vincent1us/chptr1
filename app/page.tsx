import Image from "next/image";

export default function Home() {
  return (
    <div className="bg-gradient-to-br from-green-950 via-green-900 to-gray-900 text-white">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-6 md:px-12 py-6">
        <h1 className="text-2xl md:text-3xl font-bold">Centous</h1>
        <ul className="hidden md:flex space-x-8 text-white font-medium">
          <li className="cursor-pointer hover:text-yellow-400">Home</li>
          <li className="cursor-pointer hover:text-yellow-400">About</li>
          <li className="cursor-pointer hover:text-yellow-400">Service</li>
          <li className="cursor-pointer hover:text-yellow-400">Portfolio</li>
          <li className="cursor-pointer hover:text-yellow-400">Contact</li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto flex flex-col md:flex-row justify-between px-6 md:px-12 pt-20 pb-0 max-w-7xl">
        {/* Left Side */}
        <div className="max-w-2xl pt-10 text-center md:text-left">
          <h2 className="text-3xl md:text-5xl font-bold leading-snug">
            I am a Centous Pyraka.
          </h2>
          <h3 className="text-2xl md:text-4xl font-semibold text-yellow-400 mt-2">
            Frontend Developer |
          </h3>
          <p className="text-gray-300 text-base md:text-xl max-w-lg mt-6 mx-auto md:mx-0">
            I'm a ProTips man with extensive experience for over 25 years.
            My expertise is to create and design.
          </p>
          <button className="mt-9 px-6 py-3 border border-yellow-400 rounded-lg text-white hover:bg-yellow-500 transition shadow-lg shadow-yellow-400/100">
            Contact Us
          </button>
        </div>

        {/* Right Side */}
        <div className="relative mt-10 md:mt-0 flex justify-center">
          <Image
            src="/image/hahaa.png"
            alt="Centous"
            width={320}
            height={400}
            className="drop-shadow-2xl md:w-[455px] md:h-[520px]"
          />
        </div>
      </section>

      {/* About Section */}
      <section className="container mx-auto px-6 md:px-12 py-20 max-w-7xl flex flex-col md:flex-row items-center md:items-start justify-between">
        {/* Left Side - Image */}
        <div className="md:w-1/2 flex justify-center md:justify-start mb-10 md:mb-0">
          <Image
            src="/image/hahaa.png"
            alt="Profile"
            width={300}
            height={380}
            className="rounded-xl drop-shadow-2xl md:w-[400px] md:h-[500px]"
          />
        </div>

        {/* Right Side - Content */}
        <div className="md:w-1/2 space-y-5 text-center md:text-left">
          <h4 className="uppercase text-sm font-semibold text-yellow-400">
            About Us
          </h4>
          <h2 className="text-2xl md:text-4xl font-bold leading-snug">
            My Code, Your Experience <br />
            I am a <span className="text-yellow-400">Frontend Developer</span>
          </h2>
          <p className="text-gray-300 leading-relaxed text-sm md:text-base">
            I’m a frontend developer who loves to build responsive, modern, and
            creative websites. My passion is turning design into a smooth and
            interactive digital experience.
          </p>

          {/* Checklist */}
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-gray-300 text-sm md:text-base">
            <li className="flex items-center gap-2">✔ Different of web development</li>
            <li className="flex items-center gap-2">✔ Graphic designer living</li>
            <li className="flex items-center gap-2">✔ Gun Violence Prevention</li>
            <li className="flex items-center gap-2">✔ Jiusmod tempor incididunt</li>
            <li className="flex items-center gap-2">✔ Euismod tempor incididunt labore</li>
          </ul>

          {/* Button */}
          <button className="mt-6 px-6 py-3 bg-yellow-400 text-green-950 font-bold rounded-md shadow-lg hover:bg-yellow-200 transition">
            Cv Download
          </button>
        </div>
      </section>

      {/* Service Section */}
      <div className="flex justify-center items-center mt-20 mb-1">
        <h2 className="text-3xl md:text-4xl font-extrabold text-white drop-shadow-md">
          OUR SERVICE
        </h2>
      </div>

      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Web Development */}
          <div className="relative p-8 bg-white rounded-2xl shadow-xl shadow-green-500/50 pt-16 text-center">
            <span className="absolute -top-10 left-1/2 transform -translate-x-1/2 text-6xl md:text-7xl">
              💻
            </span>
            <h3 className="text-lg md:text-xl font-bold text-green-900 mb-2">
              Web Development
            </h3>
            <p className="text-gray-600 text-sm md:text-base">
              Crafting modern, responsive, and lightning-fast websites using the latest technologies.
            </p>
          </div>

          {/* UI/UX Design */}
          <div className="relative p-8 bg-white rounded-2xl shadow-xl shadow-green-500/60 pt-16 text-center">
            <span className="absolute -top-10 left-1/2 transform -translate-x-1/2 text-6xl md:text-7xl">
              🎨
            </span>
            <h3 className="text-lg md:text-xl font-bold text-green-900 mb-4">
              UI/UX Design
            </h3>
            <p className="text-gray-600 text-sm md:text-base">
              Designing engaging, intuitive, and user-friendly experiences with a focus on creativity.
            </p>
          </div>

          {/* Mobile Apps */}
          <div className="relative p-8 bg-white rounded-2xl shadow-xl shadow-green-500/60 pt-16 text-center">
            <span className="absolute -top-10 left-1/2 transform -translate-x-1/2 text-6xl md:text-7xl">
              📱
            </span>
            <h3 className="text-lg md:text-xl font-bold text-green-900 mb-4">
              Mobile Apps
            </h3>
            <p className="text-gray-600 text-sm md:text-base">
              Developing high-performance mobile apps with a sleek, modern, and seamless interface.
            </p>
          </div>
        </div>
      </section>

      {/* About History Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Left Side */}
          <div className="space-y-6 text-center md:text-left">
            <p className="text-sm text-yellow-400 uppercase font-semibold">Our Stories</p>
            <h2 className="text-3xl md:text-4xl font-bold">
              A Journey Through My Life <br /> 2005 – Now
            </h2>
            <p className="text-gray-300 text-base md:text-xl">
              This is a brief journey of my life, highlighting some important moments and milestones along the way.
            </p>

            {/* Date of Birth */}
            <div className="flex items-center justify-center md:justify-start gap-4 mt-4">
              <Image
                src="/image/hahai.png"
                alt="Profile"
                width={50}
                height={50}
                className="rounded-full"
              />
              <div className="text-left">
                <p className="text-yellow-400 font-semibold text-lg md:text-xl">Date Of Birth</p>
                <p className="text-gray-300 text-sm">15, May 2005</p>
              </div>
            </div>
          </div>

          {/* Right Side - Timeline */}
          <div className="space-y-4 relative">
            {[
              { year: 2005, text: "Born and started my first chapter in life. Surrounded by family love, this year marked the beginning of my journey." },
              { year: 2012, text: "Entered elementary school and began learning new things every day. I discovered curiosity for knowledge and built my first circle of friends." },
              { year: 2018, text: "Moved forward to middle school, where I explored new interests such as technology, creativity, and teamwork. I also learned discipline and responsibility." },
              { year: 2021, text: "Started high school, a phase filled with challenges and opportunities. I built stronger friendships, joined activities that shaped my skills, and prepared for the future." },
              { year: 2024, text: "Started working at a software house, applying the knowledge I gained from school into real-world projects. This opportunity helps me grow professionally, learn teamwork in a real industry, and get closer to my dream as a senior web developer." },
            ].map((item, idx) => (
              <div 
                key={idx} 
                className="flex flex-col md:flex-row items-start md:items-center gap-3 md:gap-6 p-4 backdrop-blur-sm rounded-lg bg-green-900 shadow-md hover:bg-gray-500/50 transition"
              >
                <span className="text-yellow-400 font-bold text-base md:text-lg min-w-[70px]">
                  {item.year}
                </span>
                <p className="text-gray-200 text-sm leading-relaxed">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Newsletter */}
        <div className="mt-20 flex flex-col md:flex-row items-center justify-center gap-4">
          <h3 className="text-2xl md:text-3xl font-bold">Newsletter</h3>
          <input
            type="email"
            placeholder="Enter your email"
            className="px-4 py-2 rounded-md w-full md:w-1/3 
                      border border-yellow-300 bg-white text-gray-900
                      focus:outline-none focus:ring-2 focus:ring-green-400"
          />
          <button className="px-6 py-2 bg-yellow-400 text-black font-bold rounded-md hover:bg-yellow-500 transition">
            Subscribe
          </button>
        </div>
      </section>
    </div>
  );
}