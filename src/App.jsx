import emailjs from "@emailjs/browser";
function App() {
  const sendEmail = (e) => {
  e.preventDefault();

  emailjs.sendForm(
    "service_mv643bg",
    "template_xcqtr23",
    e.target,
    "QkHP0I0_CYeZGAOTP"
  )
  .then(() => {
    alert("Message Sent Successfully!");
  })
  .catch((error) => {
  console.log("ERROR:", error);
  alert(error.text || "Failed to send message");
});

  e.target.reset();
};
  return (
    <div className="bg-black text-white min-h-screen font-sans">

      {/* Navbar */}
      <nav className="flex justify-between items-center px-10 py-6 border-b border-gray-800 sticky top-0 bg-black z-50">

        <h1 className="text-2xl font-bold text-cyan-400">
          Sudeepthi
        </h1>

        <div className="flex gap-6 text-lg">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

      </nav>

      {/* Hero Section */}
      <section className="h-[90vh] flex flex-col justify-center items-center text-center px-6">

        <h1 className="text-6xl md:text-7xl font-extrabold leading-tight">

          Hi, I'm{" "}

          <span className="text-cyan-400">
            Gondi Sudeepthi
          </span>

        </h1>

        <p className="text-2xl text-gray-400 mt-6">
          Full Stack Development Intern
        </p>

        <p className="max-w-3xl mt-6 text-lg text-gray-500 leading-8">

          Passionate about building responsive web applications,
          solving real-world problems, and learning modern technologies
          including React, Node.js, SQL, and AI Cloud solutions.

        </p>

        <div className="flex gap-6 mt-10">

          <a
            href="https://github.com/Sudeepthi-23"
            target="_blank"
            className="bg-cyan-400 text-black px-8 py-3 rounded-xl font-semibold hover:bg-cyan-300 transition"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/gondi-sudeepthi-reddy-4269022b7"
            target="_blank"
            className="border border-cyan-400 text-cyan-400 px-8 py-3 rounded-xl font-semibold hover:bg-cyan-400 hover:text-black transition"
          >
            LinkedIn
          </a>

        </div>

      </section>

      {/* About */}
      <section
        id="about"
        className="px-10 py-20 text-center"
      >

        <h2 className="text-4xl font-bold mb-10 text-cyan-400">
          About Me
        </h2>

        <p className="max-w-4xl mx-auto text-gray-400 text-lg leading-9">

          I am currently pursuing Bachelor of Information Technology at
          Stanley College of Engineering and Technology for Women with
          a CGPA of 9.2. I am passionate about Full Stack Development,
          SQL, AI Cloud technologies, and problem solving.

          <br /><br />

          During my AI Cloud Internship at EDUNET FOUNDATION,
          I worked on deploying machine learning models on IBM Cloud
          to improve predictive accuracy and processing efficiency.

        </p>

      </section>

      {/* Skills */}
      <section
        id="skills"
        className="px-10 py-20 bg-gray-950"
      >

        <h2 className="text-4xl font-bold text-center mb-12 text-cyan-400">
          Technical Skills
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto">

          {[
            "Java",
            "Python",
            "SQL",
            "React",
            "Node.js",
            "MongoDB",
            "DBMS",
            "Data Structures",
            "OOPS",
            "GitHub",
            "MySQL",
            "C Language"
          ].map((skill) => (
            <div
              key={skill}
              className="bg-black border border-gray-800 p-6 rounded-2xl text-center text-lg font-semibold hover:bg-cyan-400 hover:text-black transition duration-300"
            >
              {skill}
            </div>
          ))}

        </div>

      </section>

      {/* Projects */}
      <section
        id="projects"
        className="px-10 py-20"
      >

        <h2 className="text-4xl font-bold text-center mb-14 text-cyan-400">
          Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">

          {/* Project Card */}
          <div className="bg-gray-950 border border-gray-800 rounded-2xl p-8 hover:scale-105 transition duration-300">

            <h3 className="text-3xl font-bold mb-4">
              Forest Fire Detection using Deep Learning
            </h3>

            <p className="text-gray-400 leading-8">

              Developed an intelligent system capable of detecting
              forest fires in real-time using deep learning techniques.

              <br /><br />

              Technologies Used:
              Python, TensorFlow, Keras, NumPy, Pandas, CNN Models.

            </p>

          </div>

          {/* Project Card */}
          <div className="bg-gray-950 border border-gray-800 rounded-2xl p-8 hover:scale-105 transition duration-300">

            <h3 className="text-3xl font-bold mb-4">
              Portfolio Website
            </h3>

            <p className="text-gray-400 leading-8">

              Built a modern responsive portfolio website using
              React and Tailwind CSS with responsive UI and
              professional sections.

            </p>

          </div>

        </div>

      </section>

      {/* Resume Section */}
      <section className="px-10 py-20 bg-gray-950 text-center">

        <h2 className="text-4xl font-bold mb-8 text-cyan-400">
          Resume
        </h2>

        <p className="text-gray-400 mb-8">
          Download my professional resume below.
        </p>

        <button className="bg-cyan-400 text-black px-8 py-4 rounded-xl font-semibold hover:bg-cyan-300 transition">
          Download Resume
        </button>

      </section>

      {/* Contact */}
      {/* Contact */}
<section
  id="contact"
  className="px-10 py-20 text-center"
>

  <h2 className="text-4xl font-bold mb-10 text-cyan-400">
    Contact Me
  </h2>

  <form
    onSubmit={sendEmail}
    className="max-w-2xl mx-auto space-y-6"
  >

    <input
      type="text"
      name="name"
      placeholder="Your Name"
      required
      className="w-full p-4 rounded-xl bg-gray-900 border border-gray-700"
    />

    <input
      type="email"
      name="email"
      placeholder="Your Email"
      required
      className="w-full p-4 rounded-xl bg-gray-900 border border-gray-700"
    />

    <textarea
      name="message"
      placeholder="Your Message"
      rows="5"
      required
      className="w-full p-4 rounded-xl bg-gray-900 border border-gray-700"
    ></textarea>

    <button
      type="submit"
      className="bg-cyan-400 text-black px-8 py-4 rounded-xl font-semibold hover:bg-cyan-300 transition"
    >
      Send Message
    </button>

  </form>

</section>

    </div>
  );
}

export default App;