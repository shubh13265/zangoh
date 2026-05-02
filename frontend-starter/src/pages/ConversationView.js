// src/pages/ConversationView.js
import React, { useEffect, useState } from 'react';
import {
  Box,
  Flex,
  Text,
  Button,
  VStack,
  HStack,
  Avatar,
  Divider,
  Input, // Added for messaging
  Textarea, // Added for notes
  useToast,
  Badge,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  ModalCloseButton,
  useDisclosure,
  FormControl,
  FormLabel,
  Spinner,
  IconButton,
  Grid,
  GridItem,
  InputGroup,
  InputLeftElement,
  Heading,
  Card,
  SimpleGrid,
  Icon,
} from '@chakra-ui/react';
import { FiMic, FiSearch, FiMoreHorizontal, FiArrowUpRight } from 'react-icons/fi';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppData } from '../context/AppDataContext';
import api from '../api';
import { getTemplates } from '../api';

const TemplateSelectorModal = ({ isOpen, onClose, onSelect, customerName }) => {
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [variables, setVariables] = useState({});

  useEffect(() => {
    if (isOpen) {
      loadTemplates();
      setSelectedTemplate(null);
      setVariables({});
    }
  }, [isOpen]);

  const loadTemplates = async () => {
    try {
      setLoading(true);
      const data = await getTemplates();
      setTemplates(data);
    } catch (err) {
      console.error('Failed to load templates', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectTemplate = (template) => {
    setSelectedTemplate(template);
    const initialVars = {};
    (template.variables || []).forEach(v => {
      if (v.name.toLowerCase() === 'customername' && customerName) {
        initialVars[v.name] = customerName;
      } else {
        initialVars[v.name] = '';
      }
    });
    setVariables(initialVars);
  };

  const handleApply = () => {
    let finalContent = selectedTemplate.content;
    for (const [key, value] of Object.entries(variables)) {
      finalContent = finalContent.replace(new RegExp(`\\{\\{${key}\\}\\}`, 'g'), value);
    }
    onSelect(finalContent);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="6xl">
      <ModalOverlay />
      <ModalContent bg="white" borderRadius="xl" overflow="hidden" maxW="1200px">
        <ModalBody p={0}>
          <Grid templateColumns="240px 1fr 300px" minH="600px">
            {/* Left Nav */}
            <Box borderRight="1px solid" borderColor="gray.200" p={6}>
              <InputGroup mb={6}>
                <InputLeftElement pointerEvents="none"><FiSearch color="gray.300" /></InputLeftElement>
                <Input placeholder="Search" borderRadius="full" bg="gray.50" />
              </InputGroup>
              <VStack align="stretch" spacing={2} mb={6}>
                <Button variant="ghost" justifyContent="flex-start" size="sm">All</Button>
                <Button variant="ghost" justifyContent="flex-start" size="sm">Popular</Button>
              </VStack>
              <Text fontWeight="bold" mb={3} fontSize="sm" color="gray.400">Use Cases</Text>
              <VStack align="stretch" spacing={1} mb={6}>
                <Button variant="solid" bg="purple.100" color="purple.800" justifyContent="flex-start" size="sm">Onboarding</Button>
                <Button variant="ghost" justifyContent="flex-start" size="sm">Return</Button>
                <Button variant="ghost" justifyContent="flex-start" size="sm">Engagement</Button>
                <Button variant="ghost" justifyContent="flex-start" size="sm">Transaction</Button>
              </VStack>
              <Text fontWeight="bold" mb={3} fontSize="sm" color="gray.400">Channels</Text>
              <VStack align="stretch" spacing={1}>
                <Button variant="ghost" justifyContent="flex-start" size="sm">Website</Button>
                <Button variant="ghost" justifyContent="flex-start" size="sm">Mobile</Button>
                <Button variant="ghost" justifyContent="flex-start" size="sm">Messenger</Button>
              </VStack>
            </Box>

            {/* Center Grid */}
            <Box p={6} borderRight="1px solid" borderColor="gray.200" bg="white">
              <HStack justify="space-between" mb={6}>
                <Heading size="md" color="gray.700">Response Templates</Heading>
              </HStack>
              <HStack bg="gray.100" p={1} borderRadius="full" display="inline-flex" mb={6}>
                <Button size="sm" borderRadius="full" colorScheme="purple" variant="solid" px={6}>My Templates</Button>
                <Button size="sm" borderRadius="full" variant="ghost" px={6}>Shared Templates</Button>
              </HStack>

              {loading ? (
                <Flex justify="center" p={10}><Spinner size="xl" /></Flex>
              ) : (
                <SimpleGrid columns={2} spacing={6}>
                  {templates.length === 0 && <Text color="gray.500">No templates available.</Text>}
                  {templates.map(t => (
                    <Card key={t.id} borderRadius="xl" overflow="hidden" p={0} border={selectedTemplate?.id === t.id ? "2px solid" : "1px solid"} borderColor={selectedTemplate?.id === t.id ? "purple.500" : "gray.200"} boxShadow="sm" cursor="pointer" onClick={() => handleSelectTemplate(t)}>
                      <Box p={4} bg="white">
                        <Box bg="gray.50" p={3} borderRadius="md" minH="80px" mb={3}>
                          <Text fontSize="sm" color="gray.700" noOfLines={3}>{t.content}</Text>
                        </Box>
                        <Text fontWeight="bold" fontSize="sm" mb={3}>{t.name}</Text>
                        <HStack wrap="wrap" gap={1}>
                          <Badge bg="gray.100" color="gray.600" borderRadius="full" px={2} textTransform="none" fontWeight="normal">
                            <Icon as={FiSearch} mr={1} boxSize={3} /> {t.category || 'General'}
                          </Badge>
                        </HStack>
                      </Box>
                    </Card>
                  ))}
                </SimpleGrid>
              )}
            </Box>

            {/* Right Preview */}
            <Box p={8} bg="white">
              <Heading size="md" color="gray.700" mb={8}>Preview</Heading>
              {!selectedTemplate ? (
                <Text color="gray.500">Select a template to preview.</Text>
              ) : (
                <Flex direction="column" h="full">
                  <Box p={6} bg="white" borderRadius="2xl" border="1px solid" borderColor="gray.100" boxShadow="sm" mb={8} position="relative">
                    <HStack spacing={3} align="flex-start">
                      <Badge 
                        bg="blue.50" 
                        color="blue.600" 
                        borderRadius="full" 
                        px={3} 
                        py={1} 
                        textTransform="none" 
                        display="flex" 
                        alignItems="center"
                        fontSize="xs"
                      >
                        <Icon as={FiArrowUpRight} mr={1} boxSize={3} /> Chat
                      </Badge>
                      <Box flex="1">
                        <Text fontSize="sm" color="gray.700" lineHeight="tall">
                          {(() => {
                            let text = selectedTemplate.content;
                            for (const [k, v] of Object.entries(variables)) {
                              text = text.replace(new RegExp(`\\{\\{${k}\\}\\}`, 'g'), v || `[${k}]`);
                            }
                            return text;
                          })()}
                        </Text>
                      </Box>
                      <IconButton icon={<FiMoreHorizontal />} size="xs" variant="ghost" aria-label="more" color="gray.300" />
                    </HStack>
                  </Box>
                  
                  {/* Variables form */}
                  {(selectedTemplate.variables || []).length > 0 && (
                    <Box mb={8}>
                      <Text fontWeight="bold" fontSize="sm" mb={4}>Variables</Text>
                      <VStack align="stretch" spacing={4}>
                        {(selectedTemplate.variables || []).map(v => (
                          <FormControl key={v.name}>
                            <FormLabel fontSize="xs" color="gray.500" mb={1}>{v.name}</FormLabel>
                            <Input 
                              size="sm" 
                              borderRadius="md"
                              value={variables[v.name] || ''} 
                              onChange={(e) => setVariables({...variables, [v.name]: e.target.value})} 
                            />
                          </FormControl>
                        ))}
                      </VStack>
                    </Box>
                  )}

                  <HStack justify="flex-end" spacing={4} mt="auto" pb={8}>
                    <Button 
                      variant="gray" 
                      bg="gray.50" 
                      color="gray.700" 
                      borderRadius="xl" 
                      px={8} 
                      onClick={() => setSelectedTemplate(null)}
                    >
                      Cancel
                    </Button>
                    <Button 
                      bg="#4338CA" 
                      color="white" 
                      _hover={{ bg: '#3730A3' }} 
                      borderRadius="xl" 
                      px={8} 
                      onClick={handleApply}
                    >
                      Insert
                    </Button>
                  </HStack>
                </Flex>
              )}
            </Box>
          </Grid>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
};

const ConversationView = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { conversations, setConversations, updateConversation } = useAppData();
  const [conversation, setConversation] = useState(null);
  const [isIntervening, setIsIntervening] = useState(false);
  const [messageText, setMessageText] = useState('');
  const [notes, setNotes] = useState('');
  const [isListening, setIsListening] = useState(false);
  const toast = useToast();
  const { isOpen: isTemplateOpen, onOpen: onTemplateOpen, onClose: onTemplateClose } = useDisclosure();

  const startVoiceRecognition = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      toast({ title: 'Speech recognition not supported in this browser.', status: 'error' });
      return;
    }
    
    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    
    recognition.onstart = () => {
      setIsListening(true);
    };
    
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setMessageText((prev) => prev + (prev ? ' ' : '') + transcript);
    };
    
    recognition.onerror = (event) => {
      toast({ title: 'Error recognizing speech.', description: event.error, status: 'error' });
      setIsListening(false);
    };
    
    recognition.onend = () => {
      setIsListening(false);
    };
    
    recognition.start();
  };

  useEffect(() => {
    // If we land on '/conversationView' with no ID, show a placeholder or let them pick
    if (!id) return;
    const conv = conversations.find(conv => conv.id === id || conv._id === id);
    setConversation(conv);
    if (conv?.humanIntervention?.occurred) {
      setIsIntervening(true);
    }
  }, [conversations, id]);

  if (!id) {
    return <Box p={4}><Text>Please select a conversation from the Dashboard to view details.</Text></Box>;
  }


  if (!conversation) {
    return <Text p={4}>Loading conversation details...</Text>;
  }

  // Defensive: Ensure messages is always an array
  const messages = Array.isArray(conversation.messages) ? conversation.messages : [];
  // Defensive: Ensure metrics is always an object
  const metrics = conversation.metrics || {};
  // Defensive: Ensure customer is always an object
  const customer = conversation.customer || {};
  // Defensive: Ensure tags is always an array
  const tags = Array.isArray(conversation.tags) ? conversation.tags : [];

  const handleIntervene = async () => {
    try {
      await api.post('/api/intervene', { conversationId: conversation.id, supervisorId: 'super-1', notes: 'Taking over' });
      setIsIntervening(true);
      
      // Update global context state for dashboard sync
      if (updateConversation) {
        updateConversation(conversation.id, { status: 'escalated' });
      }
      
      toast({ title: 'You have taken over the conversation.', status: 'success' });
    } catch (e) {
      // Mock action in case endpoint isn't fully ready
      setIsIntervening(true);
    }
  };

  const handleRelease = async () => {
    try {
      await api.post('/api/intervene/release', { conversationId: conversation.id, supervisorNotes: notes });
      setIsIntervening(false);
      toast({ title: 'Control returned to AI.', status: 'info' });
      setNotes('');
    } catch (e) {
      setIsIntervening(false);
      setNotes('');
    }
  };

  const handleSendMessage = async () => {
    if (!messageText.trim()) return;
    
    const currentMessages = Array.isArray(conversation.messages) ? conversation.messages : [];
    
    try {
      await api.post(`/api/conversations/${conversation.id}/messages`, {
        sender: 'supervisor',
        text: messageText
      });
      // Mock updating local state immediately for fast feedback
      const updatedMessages = [...currentMessages, { sender: 'supervisor', text: messageText, timestamp: new Date().toISOString() }];
      setConversation({ ...conversation, messages: updatedMessages });
      setMessageText('');
    } catch (error) {
      const updatedMessages = [...currentMessages, { sender: 'supervisor', text: messageText, timestamp: new Date().toISOString() }];
      setConversation({ ...conversation, messages: updatedMessages });
      setMessageText('');
    }
  };

  const handleMarkResolved = async () => {
    try {
      await api.patch(`/api/conversations/${conversation.id}/status`, { status: 'resolved' });
      
      // Update local component state
      setConversation(prev => ({ ...prev, status: 'resolved' }));
      
      // Update global context state for dashboard sync
      if (updateConversation) {
        updateConversation(conversation.id, { status: 'resolved' });
      }

      toast({
        title: "Conversation Resolved",
        description: "The status has been updated to resolved.",
        status: "success",
        duration: 3000,
        isClosable: true,
      });
    } catch (error) {
      console.error("Failed to mark resolved", error);
      toast({
        title: "Error",
        description: "Could not update status.",
        status: "error",
      });
    }
  };

  return (
    <Flex p={4} gap={6} flexDir={{ base: 'column', xl: 'row' }}>
      {/* Left Sidebar: Customer Conversations */}
      <Box flex="0.8" bg="white" borderRadius="xl" boxShadow="sm" p={5} display={{ base: 'none', xl: 'block' }}>
        <Text fontSize="lg" fontWeight="bold" mb={4}>Customer Conversations</Text>
        <VStack align="stretch" spacing={4} overflowY="auto" maxH="calc(100vh - 150px)">
          {conversations.map((conv) => {
            const isActive = (conv.id === id || conv._id === id);
            return (
              <HStack 
                key={conv.id || conv._id} 
                p={3} 
                borderRadius="lg" 
                cursor="pointer" 
                bg={isActive ? 'purple.50' : 'transparent'}
                border="1px solid"
                borderColor={isActive ? 'purple.200' : 'gray.100'}
                _hover={{ bg: 'gray.50' }}
                onClick={() => navigate(`/conversation/${conv.id || conv._id}`)}
                spacing={3}
              >
                <Avatar size="sm" name={conv.customer?.name} src={conv.customer?.avatar} />
                <Box flex="1">
                  <Text fontSize="sm" fontWeight="bold" noOfLines={1}>{conv.customer?.name || 'Unknown'}</Text>
                  <HStack spacing={1}>
                    <Badge fontSize="2xs" colorScheme={conv.status === 'active' ? 'red' : conv.status === 'resolved' ? 'green' : 'gray'} borderRadius="full">
                      {conv.status}
                    </Badge>
                    <Text fontSize="2xs" color="gray.500">⏱ 5m</Text>
                  </HStack>
                </Box>
              </HStack>
            );
          })}
        </VStack>
      </Box>

      {/* Chat Area */}
      <Box flex="2" bg="white" borderRadius="xl" boxShadow="sm" p={5}>
        <HStack justify="space-between" mb={4} bg="gray.50" p={4} borderRadius="lg">
          <HStack spacing={4}>
            <Avatar name={customer.name || 'Unknown'} src="https://bit.ly/ryan-florence" />
            <Box>
              <Text fontSize="lg" fontWeight="bold">{customer.name || 'Unknown'} - #{conversation.id.slice(-5)}</Text>
              <HStack mt={1}>
                <Badge colorScheme={conversation.status === 'active' ? 'red' : 'gray'} borderRadius="full" px={2}>{conversation.status}</Badge>
                {conversation.alertLevel === 'high' && <Badge colorScheme="red" borderRadius="full" px={2}>High Alert</Badge>}
              </HStack>
            </Box>
          </HStack>
          {!isIntervening ? (
            <Button bg="#4338CA" color="white" borderRadius="full" _hover={{ bg: '#3730A3' }} onClick={handleIntervene}>Take Over</Button>
          ) : (
            <Button colorScheme="green" borderRadius="full" onClick={handleRelease} isDisabled={!notes.trim()}>Return to AI</Button>
          )}
        </HStack>
        
        <Box 
          bg="gray.50" 
          p={4} 
          borderRadius="md" 
          minHeight="400px" 
          maxHeight="500px" 
          overflowY="auto" 
          mb={4}
          border="1px solid"
          borderColor="gray.200"
        >
          <VStack align="stretch" spacing={4}>
            {messages.length === 0 ? (
              <Text color="gray.400" textAlign="center">No messages yet.</Text>
            ) : (
              messages.map((msg, index) => {
                const isCustomer = msg.sender === 'customer';
                const isSupervisor = msg.sender === 'supervisor';
                return (
                  <Box
                    key={index}
                    alignSelf={isCustomer ? 'flex-start' : 'flex-end'}
                    bg={isCustomer ? 'white' : (isSupervisor ? 'purple.100' : 'blue.100')}
                    p={3}
                    borderRadius="lg"
                    maxWidth="80%"
                    boxShadow="sm"
                    border="1px solid"
                    borderColor={isCustomer ? 'gray.200' : 'transparent'}
                  >
                    <Text fontSize="xs" fontWeight="bold" color="gray.500" mb={1}>
                      {(msg.sender || 'unknown').toUpperCase()}
                    </Text>
                    <Text>{msg.text || ''}</Text>
                  </Box>
                );
              })
            )}
          </VStack>
        </Box>

        {isIntervening && (
          <Box mt={4}>
            <Box position="relative" bg="white" borderRadius="xl" border="1px solid" borderColor="gray.200" p={2} boxShadow="sm">
              <HStack spacing={2} align="center">
                <Input 
                  placeholder="Respond" 
                  variant="unstyled"
                  px={4}
                  py={2}
                  value={messageText} 
                  onChange={(e) => setMessageText(e.target.value)} 
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                />
                
                <HStack spacing={2} pr={2}>
                  <IconButton 
                    icon={<FiMic />} 
                    size="sm"
                    variant="ghost"
                    onClick={startVoiceRecognition} 
                    colorScheme={isListening ? 'red' : 'gray'} 
                    aria-label="Voice input" 
                    isRound
                  />
                  
                  <Button 
                    size="sm" 
                    variant="outline" 
                    borderRadius="full" 
                    rightIcon={<Icon as={FiMoreHorizontal} />}
                    onClick={onTemplateOpen}
                    fontSize="xs"
                    color="gray.600"
                    px={4}
                  >
                    Template
                  </Button>
                  
                  <IconButton 
                    icon={<FiArrowUpRight />} 
                    bg="#4338CA" 
                    color="white" 
                    _hover={{ bg: '#3730A3' }}
                    size="sm"
                    borderRadius="lg"
                    onClick={handleSendMessage}
                    aria-label="Send message"
                  />
                </HStack>
              </HStack>
            </Box>
            
            <Box mt={4}>
              <Text fontSize="xs" color="gray.400" mb={1} ml={1}>Feedback Notes</Text>
              <Textarea 
                placeholder="Write here..." 
                size="sm" 
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                bg="yellow.50"
                border="none"
                borderRadius="xl"
                minH="100px"
              />
            </Box>
          </Box>
        )}
      </Box>

      {/* Sidebar: Customer Details */}
      <Box flex="1" bg="white" borderRadius="xl" boxShadow="sm" p={5}>
        <Text fontSize="lg" fontWeight="bold" mb={4}>Customer Details</Text>
        <Box bg="gray.50" p={4} borderRadius="lg" mb={4}>
          <HStack mb={2}>
            <Avatar size="md" name={customer.name || 'Unknown'} src="https://bit.ly/ryan-florence" />
            <Box>
              <Text fontWeight="bold">{customer.name || 'Unknown'}</Text>
              <Text fontSize="sm" color="gray.500">#{conversation.id.slice(-5)}</Text>
            </Box>
          </HStack>
          <Text fontSize="xs" color="gray.600">1234 Elm Street, Suite 567, Springfield, IL 62704, United States</Text>
        </Box>
        <Text fontSize="sm" color="gray.500" mb={2}>Conversation Metrics</Text>
        <HStack mb={4}>
          <Badge colorScheme="red" borderRadius="full" px={3} py={1}>Active</Badge>
          <Badge colorScheme="gray" borderRadius="full" px={3} py={1}>⏱ 5m</Badge>
        </HStack>
        <Text fontSize="sm" color="gray.500" mb={2}>Tags</Text>
        <HStack flexWrap="wrap" gap={2} mb={6}>
          {tags.length === 0 ? (
            <Badge borderRadius="full" bg="gray.100" color="gray.600" px={3} py={1}>#Return</Badge>
          ) : (
            tags.map(tag => (
              <Badge key={tag} borderRadius="full" bg="gray.100" color="gray.600" px={3} py={1} textTransform="lowercase">#{tag}</Badge>
            ))
          )}
        </HStack>
        
        <Text fontSize="sm" color="gray.500" mb={2}>Feedback Notes</Text>
        <Textarea bg="yellow.50" minH="150px" placeholder="Write here..." border="none" mb={4} />
        
        <Button 
          bg="#4338CA" 
          color="white" 
          w="full" 
          borderRadius="full" 
          _hover={{ bg: '#3730A3' }}
          onClick={handleMarkResolved}
          isDisabled={conversation.status === 'resolved'}
        >
          {conversation.status === 'resolved' ? 'Resolved' : 'Mark as Resolved'}
        </Button>
      </Box>
      <TemplateSelectorModal 
        isOpen={isTemplateOpen} 
        onClose={onTemplateClose} 
        customerName={customer.name}
        onSelect={(content) => setMessageText(content)} 
      />
    </Flex>
  );
};

export default ConversationView;
