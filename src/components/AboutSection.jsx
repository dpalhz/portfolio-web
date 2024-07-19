import experience from "../assets/experience.png";
import education from "../assets/education.png";
import { useInView } from "react-intersection-observer";

const AboutSection = () => {
  const { ref: ref1, inView: inView1 } = useInView({
    triggerOnce: false,
    threshold: 0.1,
  });

  const { ref: ref2, inView: inView2 } = useInView({
    triggerOnce: false,
    threshold: 0.1,
  });

  const { ref: ref3, inView: inView3 } = useInView({
    triggerOnce: false,
    threshold: 0.1,
  });

  return (
    <section id="about" className="relative mx-10 flex-col items-center">
      <>
        <section
          ref={ref1}
          className={`${
            inView1 ? "fadeInTwo" : ""
          } p-6 flex-1 bg-white rounded-lg flex justify-center text-center md:text-left `}
        >
          <div className="flex flex-col items-center">
            <h6 className="text-gray-600">Get to know More</h6>
            <h1 className="md:text-5xl text-3xl font-semibold mb-4 nav-link">
              About Me
            </h1>
          </div>
        </section>

        <section
          ref={ref2}
          className={`${inView2 ? "fadeInTwo" : ""} grid md:grid-cols-2 gap-5`}
        >
          <div className="border p-10 h-60 rounded-xl flex flex-col items-center text-gray-600 hover:shadow-lg">
            <img className="md:w-16 w-12" src={education} alt="education" />
            <h3 className="mb-4 font-semibold md:text-xl text-lg text-black">
              Education
            </h3>
            <p>Final year</p>
            <p>Bachelor of Information Systems</p>
          </div>

          <div className="border p-10 h-60 rounded-xl flex flex-col items-center text-gray-600 hover:shadow-lg">
            <img className="md:w-16 w-12" src={experience} alt="experience" />
            <h3 className="mb-4 font-semibold md:text-xl text-lg text-black">
              Experiences
            </h3>
            <p>2+ years</p>
            <p>Full Stack Developer</p>
          </div>
        </section>

        <section
          ref={ref3}
          className={`${
            inView3 ? "fadeInTwo" : ""
          } mt-5 text-center text-gray-600 `}
        >
          As an Information Systems undergraduate at Universitas Indonesia, I am
          passionate about web development and AI-driven solutions. Proficient
          in Java, Python, and modern web frameworks, with hands-on experience
          in Google Cloud Platform (GCP), I have honed my technical skills
          through academic and practical projects. I aim to deepen my expertise
          in full-stack development and transition into a software architect
          role, designing robust software solutions. Eager to contribute to
          innovative projects and collaborate with like-minded professionals.
        </section>
      </>
    </section>
  );
};

export default AboutSection;
