import type { FC } from "react";
import { Box, Container, Heading, Text, SimpleGrid } from "@chakra-ui/react";
import FeatureCard from "./FeatureCard";

const Features: FC = () => (
  <Box id="features" py={12}>
    <Container maxW="7xl" px={6}>
      <Heading size="lg">Features</Heading>
      <Text mt={2} color="gray.600" _dark={{ color: "gray.300" }}>
        Everything teams need to launch and grow.
      </Text>
      <SimpleGrid columns={{ base: 1, md: 3 }} spacing={6} mt={8}>
        <FeatureCard
          title="Visual Editor"
          desc="Drag, drop and craft pages with realtime collaboration."
          icon="🧩"
        />
        <FeatureCard
          title="Performance Focused"
          desc="Optimized for speed with Lighthouse-ready bundles."
          icon="⚡"
        />
        <FeatureCard
          title="Scales with you"
          desc="From solo makers to enterprises, Aurora grows with you."
          icon="📈"
        />
      </SimpleGrid>
    </Container>
  </Box>
);

export default Features;

