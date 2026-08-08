import { Forum } from "next/font/google";
import { Heading } from "../Home/Heading";
import { motion } from "framer-motion";

const forum_font = Forum({
  subsets: ["latin"],
  weight: ["400"],
});

export default function About() {
  return (
    <section className="flex items-center justify-center w-full dark:bg-black bg-white flex-col py-12 md:py-20">
      <Heading heading={"Who am i?"} />
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="relative max-w-4xl px-6 md:px-8"
      >
        {/* Decorative quote marks */}
        <div className="absolute -top-8 -left-4 text-6xl text-shade/10 font-serif">"</div>
        <div className="absolute -bottom-8 -right-4 text-6xl text-shade/10 font-serif">"</div>
        
        <p className={`text-center dark:text-white text-black text-base md:text-2xl lg:text-3xl leading-relaxed py-6 ${forum_font.className}`}>
          I am a{" "}
          <span className="text-shade font-bold relative">
            Front-End Web Developer & Designer
            <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-shade/0 via-shade to-shade/0"></span>
          </span>{" "}
          who takes great pleasure in conceptualizing and bringing to life
          visually stunning products. I am always eager to broaden my horizons and
          acquire new skills that allow me to work more efficiently.
        </p>
      </motion.div>

      {/* Decorative elements */}
      <div className="flex items-center gap-4 mt-4">
        <span className="w-12 h-px bg-gradient-to-r from-transparent to-shade/30"></span>
        <span className="text-shade/30">✦</span>
        <span className="w-12 h-px bg-gradient-to-l from-transparent to-shade/30"></span>
      </div>
    </section>
  );
}