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
} from "@chakra-ui/react";
import { SunIcon, MoonIcon } from "@chakra-ui/icons";

const Navbar: FC = () => {
  const { colorMode, toggleColorMode } = useColorMode();
  return (
    <Box
      position="sticky"
      top="0"
      zIndex="30"
      backdropFilter="blur(10px)"
      py={4}
      bgColor="transparent"
      _dark={{ bgColor: "rgba(0,0,0,0.7)" }}
    >
      <Flex
        align="center"
        justify="space-between"
        maxW="7xl"
        mx="auto"
        px={4}
      >
        <HStack spacing={4}>
          <Heading
            size="md"
            color="pink.600"
            _dark={{ color: "pink.300" }}
          >
            Aurora
          </Heading>
          <HStack spacing={2} display={{ base: "none", md: "flex" }}>
            <Link href="#features">Features</Link>
            <Link href="#testimonials">Testimonials</Link>
            <Link href="#pricing">Pricing</Link>
          </HStack>
        </HStack>
        <HStack spacing={3}>
          <IconButton
            aria-label="Toggle color mode"
            icon={colorMode === "light" ? <MoonIcon /> : <SunIcon />}
            onClick={toggleColorMode}
          />
          <Button variant="ghost" display={{ base: "none", md: "inline-flex" }}>
            Log in
          </Button>
          <Button
            colorScheme="pink"
            display={{ base: "none", md: "inline-flex" }}
          >
            Get Started
          </Button>
        </HStack>
      </Flex>
    </Box>
  );
};

export default Navbar;
