import { FaLinkedin, FaGithub } from "react-icons/fa";
import { SOCIALS } from "../constants";

const Navbar = () => {
  return (
    <nav className="mb-20 flex items-center justify-between py-6">
      <div className="flex flex-shrink-0 items-center">
        <span className="text-xl font-semibold tracking-tight">
          Aryan Bhavsar
        </span>
      </div>
      <div className="m-8 flex items-center justify-center gap-4 text-2xl">
        <a
          href={SOCIALS.linkedin}
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
          className="transition hover:text-cyan-400"
        >
          <FaLinkedin />
        </a>
        <a
          href={SOCIALS.github}
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
          className="transition hover:text-cyan-400"
        >
          <FaGithub />
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
