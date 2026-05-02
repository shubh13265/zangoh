import React, { useState, useEffect } from 'react';
import {
  Box,
  Grid,
  GridItem,
  VStack,
  HStack,
  Heading,
  Text,
  Button,
  IconButton,
  useDisclosure,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  ModalCloseButton,
  FormControl,
  FormLabel,
  Input,
  InputGroup,
  InputLeftElement,
  Textarea,
  Badge,
  SimpleGrid,
  BoxProps,
  useToast,
  Stack,
  Divider,
  Select,
  Avatar,
  Spinner,
  Flex,
} from '@chakra-ui/react';
import { FiPlus, FiEdit2, FiTrash2, FiMoreHorizontal, FiSearch } from 'react-icons/fi';
import { getTemplates, createTemplate, updateTemplate, deleteTemplate } from '../api';

const categories = ['All', 'Popular', 'Onboarding', 'Return', 'Engagement', 'Transaction', 'General'];

const Card = ({ children, ...props }) => (
  <Box p={4} bg="white" borderRadius="md" boxShadow="sm" {...props}>
    {children}
  </Box>
);

const renderContentWithVariables = (content) => {
  if (!content) return null;
  const parts = content.split(/(\{\{[^}]+\}\})/g);
  return parts.map((part, i) => {
    if (part.startsWith('{{') && part.endsWith('}}')) {
      return <Badge key={i} colorScheme="purple" mx={1}>{part.slice(2, -2).trim()}</Badge>;
    }
    return <span key={i}>{part}</span>;
  });
};

const Templates = () => {
  const [templates, setTemplates] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);
  const toast = useToast();

  useEffect(() => {
    fetchTemplates();
  }, []);

  const fetchTemplates = async () => {
    try {
      setLoading(true);
      const data = await getTemplates();
      setTemplates(data);
    } catch (err) {
      toast({ title: 'Error loading templates', status: 'error' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (activeCategory === 'All') setFiltered(templates);
    else setFiltered(templates.filter(t => t.category === activeCategory));
  }, [activeCategory, templates]);

  const openEdit = (tmpl) => {
    setSelected(tmpl);
    onOpen();
  };

  const handleCreate = () => {
    setSelected({ id: null, name: '', content: '', category: 'General' });
    onOpen();
  };

  const handleSave = async (t) => {
    if (!t.name || !t.content) {
      toast({ title: 'Name and content required', status: 'warning' });
      return;
    }

    try {
      if (t.id) {
        const updated = await updateTemplate(t.id, t);
        setTemplates(prev => prev.map(x => (x.id === updated.id ? updated : x)));
        toast({ title: 'Template updated', status: 'success' });
      } else {
        const created = await createTemplate(t);
        setTemplates(prev => [created, ...prev]);
        toast({ title: 'Template created', status: 'success' });
      }
      onClose();
    } catch (err) {
      toast({ title: 'Error saving template', status: 'error' });
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteTemplate(id);
      setTemplates(prev => prev.filter(t => t.id !== id));
      toast({ title: 'Template deleted', status: 'info' });
    } catch (err) {
      toast({ title: 'Error deleting template', status: 'error' });
    }
  };

  const handleInsert = async (content) => {
    try {
      await navigator.clipboard.writeText(content);
      toast({ title: 'Template copied to clipboard', description: 'Paste into the conversation compose box', status: 'success' });
    } catch (e) {
      toast({ title: 'Could not copy', status: 'error' });
    }
  };

  return (
    <Box>
      <HStack justify="space-between" mb={6}>
        <Box>
          <Heading size="lg" mb={2}>Response Templates</Heading>
          <HStack bg="gray.100" p={1} borderRadius="full" display="inline-flex">
            <Button size="sm" borderRadius="full" colorScheme="purple" variant="solid" px={6}>My Templates</Button>
            <Button size="sm" borderRadius="full" variant="ghost" px={6}>Shared Templates</Button>
          </HStack>
        </Box>
        <Button colorScheme="purple" borderRadius="full" onClick={handleCreate}>Create Template</Button>
      </HStack>

      <Grid templateColumns={{ base: '1fr', md: '240px 1fr' }} gap={6}>
        {/* Left Nav */}
        <GridItem>
          <VStack align="stretch" spacing={3}>
            <Box>
              <InputGroup mb={4}>
                <InputLeftElement pointerEvents="none"><FiSearch color="gray.300" /></InputLeftElement>
                <Input placeholder="Search" borderRadius="full" bg="white" />
              </InputGroup>
              <VStack align="stretch" spacing={1} mb={4}>
                <Button variant="ghost" justifyContent="flex-start">All</Button>
                <Button variant="ghost" justifyContent="flex-start">Popular</Button>
              </VStack>
              <Text fontWeight="bold" mb={2} fontSize="sm" color="gray.500">Use Cases</Text>
              <VStack align="stretch" spacing={1} mb={4}>
                {categories.filter(c => !['All', 'Popular'].includes(c)).map(cat => (
                  <Button key={cat} size="sm" variant={activeCategory === cat ? 'solid' : 'ghost'} bg={activeCategory === cat ? 'gray.200' : 'transparent'} color={activeCategory === cat ? 'black' : 'gray.600'} justifyContent="flex-start" onClick={() => setActiveCategory(cat)}>{cat}</Button>
                ))}
              </VStack>
            </Box>
            <Box bg="white" p={4} borderRadius="md" boxShadow="sm">
              <Text fontWeight="bold" mb={3}>Channels</Text>
              <VStack align="stretch" spacing={2}>
                <Button variant="ghost" justifyContent="flex-start">Website</Button>
                <Button variant="ghost" justifyContent="flex-start">Mobile</Button>
                <Button variant="ghost" justifyContent="flex-start">Messenger</Button>
              </VStack>
            </Box>
          </VStack>
        </GridItem>

        {/* Grid of templates */}
        <GridItem>
          {loading ? (
            <Flex justify="center" p={10}><Spinner size="xl" /></Flex>
          ) : (
            <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={6}>
              {filtered.map(t => (
                <Card key={t.id} borderRadius="xl" overflow="hidden" p={0} border="1px solid" borderColor="gray.200" boxShadow="sm">
                  <Box p={4} bg="white">
                    <HStack justify="space-between" align="start" mb={3}>
                      <HStack>
                        <Avatar size="xs" name="Agent" />
                        <VStack align="start" spacing={0}>
                          <Text fontSize="xs" fontWeight="bold">Agent</Text>
                          <Text fontSize="2xs" color="gray.500">System</Text>
                        </VStack>
                      </HStack>
                      <IconButton icon={<FiMoreHorizontal />} size="xs" variant="ghost" aria-label="more" />
                    </HStack>
                    <Box bg="gray.50" p={3} borderRadius="md" minH="80px">
                      <Text fontSize="sm" color="gray.700" noOfLines={3}>{renderContentWithVariables(t.content)}</Text>
                    </Box>
                  </Box>
                  <Divider />
                  <Box p={3} bg="white">
                    <HStack justify="space-between">
                      <HStack wrap="wrap" gap={1}>
                        {(t.variables || []).map(v => (
                          <Badge key={v.name} bg="gray.100" color="gray.600" borderRadius="full" px={2} textTransform="none" fontWeight="normal">
                            <Icon as={FiSearch} mr={1} boxSize={3} /> {v.name}
                          </Badge>
                        ))}
                      </HStack>
                    </HStack>
                  </Box>
                  <Divider />
                  <HStack p={2} bg="gray.50" justify="flex-start" gap={2}>
                    <IconButton icon={<FiTrash2 />} size="sm" variant="ghost" colorScheme="red" aria-label="Delete" onClick={() => handleDelete(t.id)} borderRadius="full" />
                    <IconButton icon={<FiEdit2 />} size="sm" variant="ghost" colorScheme="blue" aria-label="Edit" onClick={() => openEdit(t)} borderRadius="full" />
                    <IconButton icon={<FiPlus />} size="sm" variant="ghost" colorScheme="green" aria-label="Insert" onClick={() => handleInsert(t.content)} borderRadius="full" />
                  </HStack>
                </Card>
              ))}
              {filtered.length === 0 && <Text color="gray.500">No templates found.</Text>}
            </SimpleGrid>
          )}
        </GridItem>
      </Grid>

      {/* Edit/Create Modal with Preview */}
      <Modal isOpen={isOpen} onClose={() => { setSelected(null); onClose(); }} size="6xl">
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>{selected?.id ? 'Edit Template' : 'Create Template'}</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            {selected && (
              <Grid templateColumns={{ base: '1fr', md: '2fr 1fr' }} gap={6}>
                <Box>
                  <VStack spacing={4} align="stretch">
                    <FormControl>
                      <FormLabel>Name</FormLabel>
                      <Input value={selected.name} onChange={e => setSelected({...selected, name: e.target.value})} placeholder="Template name" />
                    </FormControl>
                    <FormControl>
                      <FormLabel>Category</FormLabel>
                      <Select value={selected.category} onChange={e => setSelected({...selected, category: e.target.value})}>
                        {categories.filter(c => c !== 'All').map(c => <option key={c} value={c}>{c}</option>)}
                      </Select>
                    </FormControl>
                    <FormControl>
                      <FormLabel>Content</FormLabel>
                      <Textarea rows={8} value={selected.content} onChange={e => setSelected({...selected, content: e.target.value})} placeholder="Hi {{customerName}}..." />
                    </FormControl>
                    <HStack>
                      <Button colorScheme="purple" onClick={() => handleSave(selected)}>Save</Button>
                      <Button variant="ghost" onClick={() => { setSelected(null); onClose(); }}>Cancel</Button>
                    </HStack>
                  </VStack>
                </Box>

                <Box bg="gray.50" p={4} borderRadius="md">
                  <Text fontWeight="bold" mb={3}>Preview</Text>
                  <Card>
                    <HStack justify="space-between">
                      <HStack>
                        <Avatar size="sm" name="Agent" />
                        <VStack align="start" spacing={0}>
                          <Text fontWeight="bold">Agent</Text>
                          <Text fontSize="xs" color="gray.500">System</Text>
                        </VStack>
                      </HStack>
                      <IconButton icon={<FiMoreHorizontal />} size="sm" aria-label="more" />
                    </HStack>
                    <Box mt={4}>
                      <Text>{renderContentWithVariables(selected.content)}</Text>
                    </Box>
                  </Card>
                </Box>
              </Grid>
            )}
          </ModalBody>
          <ModalFooter>
            {/* Footer intentionally empty - actions are inline */}
          </ModalFooter>
        </ModalContent>
      </Modal>
    </Box>
  );
};

export default Templates;
