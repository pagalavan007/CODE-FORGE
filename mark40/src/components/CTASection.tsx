import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const CTASection = () => {
  return (
    <section className="py-24 px-6">
      <div className="mx-auto max-w-3xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-foreground tracking-tight">
            Stop Learning.
            <br />
            <span className="text-primary glow-text">Start Building.</span>
          </h2>
          <p className="mt-6 text-muted-foreground max-w-lg mx-auto leading-relaxed">
            Join thousands of developers who replaced passive tutorials with hands-on 
            missions that actually prepare them for industry roles.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 glow-cyan gap-2 font-semibold text-base px-8">
              Begin Free <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
          <p className="mt-4 text-xs text-muted-foreground font-mono">
            No credit card required · First 5 missions free
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
