import type { FC } from "react";
import { ChakraProvider, Box } from "@chakra-ui/react";
import Navbar from "./Navbar";
import Hero from "./Hero";
import Features from "./Features";
import Testimonials from "./Testinomials";
import Pricing from "./Pricing";
import Footer from "./Footer";

const LandingPage: FC = () => (
  <ChakraProvider>
    <Box
      minHeight="100vh"
      bgGradient="linear(to-b, gray.50, white)"
      _dark={{ bgGradient: "linear(to-b, gray.900, gray.800)" }}
    >
      <Navbar />
      <Hero />
      <Features />
      <Testimonials />
      <Pricing />
      <Footer />
    </Box>
  </ChakraProvider>
);

export default LandingPage;

