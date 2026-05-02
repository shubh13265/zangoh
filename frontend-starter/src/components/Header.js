// src/components/Header.js
import React from 'react';
import {
  Box,
  Flex,
  IconButton,
  Input,
  InputGroup,
  InputLeftElement,
  Avatar,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  useColorMode,
  Button,
  Badge,
  Tooltip,
} from '@chakra-ui/react';
import { 
  FiSearch, 
  FiMenu, 
  FiBell, 
  FiMoon, 
  FiSun,
  FiUser,
  FiSettings,
  FiHelpCircle,
} from 'react-icons/fi';

const Header = () => {
  const { colorMode, toggleColorMode } = useColorMode();
  
  const bgColor = colorMode === 'dark' ? 'gray.800' : 'white';
  const borderColor = colorMode === 'dark' ? 'gray.700' : 'gray.200';
  
  return (
    <Box
      as="header"
      position="sticky"
      top={4}
      bg="#4338CA"
      color="white"
      borderRadius="full"
      mx={4}
      mb={6}
      px={6}
      py={3}
      zIndex={10}
      ml={{ base: 4, md: '266px' }} // 250px sidebar + 16px margin
      boxShadow="md"
    >
      <Flex justify="space-between" align="center">
        <Flex align="center">
          <IconButton
            display={{ base: 'flex', md: 'none' }}
            aria-label="Open menu"
            icon={<FiMenu />}
            variant="ghost"
            color="white"
            _hover={{ bg: 'whiteAlpha.200' }}
            mr={2}
          />
          <Box fontWeight="bold" fontSize="lg">ABC Company</Box>
        </Flex>
        
        <Flex align="center">
          <Menu>
            <MenuButton
              as={Button}
              variant="ghost"
              _hover={{ bg: 'whiteAlpha.200' }}
              _active={{ bg: 'whiteAlpha.300' }}
              rightIcon={<Avatar size="sm" src="https://bit.ly/dan-abramov" />}
              borderRadius="full"
              px={2}
              py={1}
            >
            </MenuButton>
            <MenuList color="black">
              <MenuItem icon={<FiUser />}>Profile</MenuItem>
              <MenuItem icon={<FiSettings />}>Settings</MenuItem>
              <MenuItem icon={<FiHelpCircle />}>Help</MenuItem>
            </MenuList>
          </Menu>
        </Flex>
      </Flex>
    </Box>
  );
};

export default Header;
