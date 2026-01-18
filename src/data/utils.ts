const fadeInUpVariants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: (custom: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.3,
      delay: custom * 0.05 + 0.2,
      ease: [0.215, 0.61, 0.355, 1.0] as const,
    },
  }),
};

export { fadeInUpVariants };
