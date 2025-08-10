import type { FC } from "react";
import {
    Box,
    Flex,
    Heading,
    HStack,
    Link,
    Button,
    IconButton,
    useColorMode,
    Text,
    Container,
    VStack,
    Avatar,
    SimpleGrid,
    Badge,
} from "@chakra-ui/react";
import { motion } from "framer-motion";

const MotionBox = motion(Box);

const Hero: FC = () => (
  <Box py={16}>
    <Container maxW="7xl" px={6}>
      <Flex
        direction={{ base: "column-reverse", md: "row" }}
        gap={8}
        align="center"
      >
        <Box w={{ base: "full", md: "50%" }}>
          <MotionBox
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Heading fontSize={{ base: "4xl", md: "5xl" }}>
              Beautifully simple product landing
            </Heading>
            <Text mt={4} fontSize="lg" color="gray.600" _dark={{ color: "gray.300" }}>
              Build, ship and iterate faster with Aurora — a design-first platform
              that helps teams create delightful user experiences.
            </Text>
            <HStack mt={6} spacing={3}>
              <Button size="lg" colorScheme="pink">
                Start free
              </Button>
              <Button variant="ghost" size="lg">
                See docs
              </Button>
            </HStack>
            <HStack mt={6} spacing={2}>
              <Badge>Popular</Badge>
              <Text fontSize="sm">Trusted by teams at startups and agencies</Text>
            </HStack>
          </MotionBox>
        </Box>
        <MotionBox
          w={{ base: "full", md: "50%" }}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Box
            bgGradient="linear(to-tr, pink.100, pink.50)"
            _dark={{ bgGradient: "linear(to-tr, pink.900, pink.800)" }}
            p={8}
            rounded="3xl"
            shadow="xl"
          >
            <Box
              as="img"
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
              alt="mock"
              borderRadius="xl"
              width="100%"
              height="16rem"
              objectFit="cover"
            />
          </Box>
        </MotionBox>
      </Flex>
    </Container>
  </Box>
);

export default Hero;
