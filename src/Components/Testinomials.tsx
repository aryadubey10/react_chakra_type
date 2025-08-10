// import type { FC } from "react";
// import { Box, Container, Heading, Text, SimpleGrid } from "@chakra-ui/react";
// import TestimonialCard from "./TestimonialCard";

// const Testimonials: FC = () => (
//   <Box id="testimonials" py={12} bgGradient="linear(to-b, transparent, gray.50)" _dark={{ bgGradient: "linear(to-b, transparent, gray.900)" }}>
//     <Container maxW="7xl" px={6}>
//       <Heading size="lg">What customers say</Heading>
//       <Text mt={2} color="gray.600" _dark={{ color: "gray.300" }}>Real feedback from early users.</Text>
//       <SimpleGrid columns={{ base: 1, md: 3 }} spacing={6} mt={8}>
//         <TestimonialCard name="Priya Sharma" role="Product Designer, BetaCo" quote="Aurora helped our team prototype and ship faster." />
//         <TestimonialCard name="Rahul Verma" role="CTO, QuickShip" quote="We cut landing page build time in half." />
//         <TestimonialCard name="Anika Das" role="Founder, Marketly" quote="The small touches make a huge difference." />
//       </SimpleGrid>
//     </Container>
//   </Box>
// );
// export default Testimonials;

import type { FC } from "react";
import { Box, Container, Heading, Text, SimpleGrid } from "@chakra-ui/react";
import TestimonialCard from "./TestimonialCard";

const Testimonials: FC = () => (
  <Box
    id="testimonials"
    py={12}
    bgGradient="linear(to-b, transparent, gray.50)"
    _dark={{ bgGradient: "linear(to-b, transparent, gray.900)" }}
  >
    <Container maxW="7xl" px={6}>
      <Heading size="lg">What customers say</Heading>
      <Text mt={2} color="gray.600" _dark={{ color: "gray.300" }}>
        Real feedback from early users.
      </Text>
      <SimpleGrid columns={{ base: 1, md: 3 }} spacing={6} mt={8}>
        <TestimonialCard
          name="Priya Sharma"
          role="Product Designer, BetaCo"
          quote="Aurora helped our team prototype and ship faster."
        />
        <TestimonialCard
          name="Rahul Verma"
          role="CTO, QuickShip"
          quote="We cut landing page build time in half."
        />
        <TestimonialCard
          name="Anika Das"
          role="Founder, Marketly"
          quote="The small touches make a huge difference."
        />
      </SimpleGrid>
    </Container>
  </Box>
);

export default Testimonials;
