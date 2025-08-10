import { useState, type FC } from "react";
import {
  Box,
  Container,
  Heading,
  Text,
  HStack,
  Button,
  SimpleGrid,
  VStack,
} from "@chakra-ui/react";
import { motion } from "framer-motion";

const MotionBox = motion(Box);

const Pricing: FC = () => {
  const [billing, setBilling] = useState<"monthly" | "annual">("monthly");

  return (
    <Box id="pricing" py={12}>
      <Container maxW="5xl" px={6}>
        <Heading size="lg">Pricing</Heading>
        <Text mt={2} color="gray.600" _dark={{ color: "gray.300" }}>
          Simple, predictable pricing.
        </Text>
        <HStack spacing={4} mt={4}>
          <Button
            variant={billing === "monthly" ? "solid" : "ghost"}
            onClick={() => setBilling("monthly")}
          >
            Monthly
          </Button>
          <Button
            variant={billing === "annual" ? "solid" : "ghost"}
            onClick={() => setBilling("annual")}
          >
            Annual (save 20%)
          </Button>
        </HStack>
        <SimpleGrid columns={{ base: 1, md: 3 }} spacing={6} mt={8}>
          <MotionBox
            whileHover={{ scale: 1.03 }}
            bgColor="whiteAlpha.600"
            _dark={{ bgColor: "gray.800" }}
            p={6}
            borderRadius="2xl"
            boxShadow="md"
          >
            <VStack align="start">
              <Heading size="md">Starter</Heading>
              <Text fontSize="3xl" fontWeight="bold">
                {billing === "monthly" ? "$9" : "$90"}/mo
              </Text>
              <Text>Basic features for personal projects</Text>
              <Button colorScheme="pink" mt={4}>
                Choose
              </Button>
            </VStack>
          </MotionBox>
          <MotionBox
            whileHover={{ scale: 1.03 }}
            bgColor="pink.600"
            color="white"
            p={6}
            borderRadius="2xl"
            boxShadow="lg"
          >
            <VStack align="start">
              <Heading size="md">Pro</Heading>
              <Text fontSize="3xl" fontWeight="bold">
                {billing === "monthly" ? "$29" : "$290"}/mo
              </Text>
              <Text>For growing teams</Text>
              <Button variant="ghost" mt={4} bg="whiteAlpha.200">
                Choose
              </Button>
            </VStack>
          </MotionBox>
          <MotionBox
            whileHover={{ scale: 1.03 }}
            bgColor="whiteAlpha.600"
            _dark={{ bgColor: "gray.800" }}
            p={6}
            borderRadius="2xl"
            boxShadow="md"
          >
            <VStack align="start">
              <Heading size="md">Enterprise</Heading>
              <Text fontSize="3xl" fontWeight="bold">
                Contact
              </Text>
              <Text>Custom SLAs, onboarding and support</Text>
              <Button mt={4}>Contact us</Button>
            </VStack>
          </MotionBox>
        </SimpleGrid>
      </Container>
    </Box>
  );
};

export default Pricing;
