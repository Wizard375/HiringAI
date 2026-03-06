"use client";

import { Star, Quote } from "lucide-react";
import { motion } from "framer-motion";

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Abhishek Anand",
      role: "Co-founder",
      company: "Olinp Technologies",
      image: "AA",
      rating: 4,
      text: "Hiring Bazaar AI cut our time-to-hire by 70%. We're earning referral fees from candidates we didn't hire. It's transformed recruitment into a profit center.",
    },
    {
      name: "Deepak",
      role: "Managing Director",
      company: "Kritcure Pharma",
      image: "D",
      rating: 5,
      text: "30% reduction in hiring costs and a steady stream of passive income. This is the innovation the recruitment industry has been waiting for.",
    },
  ];

  return (
    <section
      id="testimonials"
      className="py-10 sm:py-10 lg:py-20 relative bg-white overflow-hidden"
    >
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* HEADER */}
        <div className="max-w-3xl mx-auto text-center mb-16 sm:mb-24 lg:mb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-[10px] sm:text-xs font-bold tracking-widest uppercase mb-6 sm:mb-8"
          >
            Success Stories
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black mb-6 sm:mb-8 leading-tight tracking-tight"
          >
            Chosen by <br />
            <span className="text-primary italic">High-Growth</span> Teams.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto font-medium"
          >
            Join hundreds of forward-thinking companies automating their
            recruitment workflows.
          </motion.p>
        </div>

        {/* TESTIMONIAL GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-10">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group p-6 sm:p-8 lg:p-10 xl:p-12 rounded-2xl lg:rounded-3xl bg-gray-50/60 border border-black/5 relative overflow-hidden transition-all duration-500 hover:bg-white hover:shadow-[0_30px_60px_rgba(0,0,0,0.08)] hover:border-primary/20"
            >
              <Quote className="absolute top-6 sm:top-8 right-6 sm:right-8 w-10 h-10 sm:w-14 sm:h-14 lg:w-20 lg:h-20 text-primary/5 -rotate-12" />

              {/* Rating */}
              <div className="flex gap-1 mb-6 sm:mb-8">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 sm:h-5 sm:w-5 fill-primary text-primary"
                  />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-base sm:text-lg md:text-xl lg:text-2xl font-medium leading-relaxed mb-8 sm:mb-10 lg:mb-12 text-foreground italic relative z-10">
                "{testimonial.text}"
              </blockquote>

              {/* Footer */}
              <div className="flex items-center gap-4 sm:gap-6 pt-6 sm:pt-8 border-t border-black/5">
                <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-xl sm:rounded-2xl bg-primary text-primary-foreground flex items-center justify-center font-black text-base sm:text-lg lg:text-xl shadow-glow">
                  {testimonial.image}
                </div>

                <div>
                  <h4 className="font-black text-base sm:text-lg lg:text-xl tracking-tight">
                    {testimonial.name}
                  </h4>
                  <p className="text-[10px] sm:text-xs text-primary font-bold tracking-widest uppercase">
                    {testimonial.role} • {testimonial.company}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
