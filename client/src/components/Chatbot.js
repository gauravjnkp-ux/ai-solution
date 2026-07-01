import React, { useState, useRef, useEffect } from 'react';
import './Chatbot.css';

const FAQS = [
  { keys: ['hello','hi','hey','morning','afternoon','greet'], answer: "Hi there! 👋 I'm Aria, the AI-Solutions virtual assistant. How can I help you today?", suggestions: ['What services do you offer?','How do I request a demo?','How can I contact you?'] },
  { keys: ['service','offer','solution','what do you do','what can'], answer: "We offer:\n• 🤖 AI Virtual Assistants\n• ⚡ Rapid Prototyping\n• 📊 Digital Experience Analytics\n• 🔗 System Integration\n• 🛡️ Secure Cloud Deployment\n• 🎯 Custom AI Development\n\nWant to know more about any of these?", suggestions: ['Tell me about AI Virtual Assistants','Tell me about Rapid Prototyping','How do I get started?'] },
  { keys: ['virtual assistant','chatbot','ai assistant','aria'], answer: "Our AI Virtual Assistant handles customer queries, internal support, and complex workflows 24/7. It learns from interactions and integrates with your existing systems.", suggestions: ['How do I get one?','What industries do you serve?','Contact the team'] },
  { keys: ['prototype','rapid','fast','quick build','72 hour'], answer: "Our rapid prototyping service goes from brief to working product in as little as 72 hours using AI-assisted development and an agile process.", suggestions: ['How do I request a demo?','How much does it cost?','Contact the team'] },
  { keys: ['demo','book','request','meeting','appointment'], answer: "To book a demo, please use the Contact Us form on this page. Our team will get back to you within one business day. 📋", suggestions: ['Go to Contact form','What do I need to prepare?'] },
  { keys: ['price','cost','how much','pricing','fee','charge'], answer: "Pricing is project-specific and tailored to your needs. Submit your requirements via the Contact Us form and we'll put together a proposal.", suggestions: ['Go to Contact form','What services do you offer?'] },
  { keys: ['contact','email','phone','reach','get in touch','address'], answer: "You can reach us at:\n📧 hello@ai-solutions.co.uk\n📞 +44 191 000 0000\n📍 Sunderland, SR1 3SD\n\nOr use the Contact Us form on this page.", suggestions: ['Go to Contact form','Book a demo'] },
  { keys: ['industry','sector','healthcare','finance','manufacturing','education','logistics','retail'], answer: "We work across Healthcare, Finance, Manufacturing, Education, Logistics, and Retail. Our solutions are always adapted to the specific needs of your sector.", suggestions: ['See our case studies','What services do you offer?'] },
  { keys: ['location','where','based','office','sunderland','headquarter'], answer: "We're headquartered in Sunderland, UK, and we serve clients in over 40 countries globally. 🌍", suggestions: ['Contact the team','What services do you offer?'] },
  { keys: ['event','webinar','conference','attend','summit'], answer: "We have upcoming events! Check the Events section for the London Summit, live webinars, and the TechNorth 2025 exhibition. Use the Contact form to request an invite.", suggestions: ['What services do you offer?','Contact for invite'] },
  { keys: ['thank','thanks','great','awesome','helpful','perfect'], answer: "You're very welcome! 😊 Is there anything else I can help you with?", suggestions: ['What services do you offer?','Contact the team'] },
  { keys: ['bye','goodbye','see you','done','ciao'], answer: "Thanks for chatting! Feel free to come back anytime. Have a great day! 👋", suggestions: [] },
];

const DEFAULT = { answer: "I'm not sure I caught that — but I'd love to help! Try browsing the site or sending a message via the Contact Us form.", suggestions: ['What services do you offer?','Contact the team','Book a demo'] };

function getReply(text) {
  const t = text.toLowerCase();
  return FAQS.find(f => f.keys.some(k => t.includes(k))) || DEFAULT;
}

function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [input, setInput] = useState('');
  const [initialised, setInitialised] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  const openChat = () => {
    setOpen(true);
    if (!initialised) {
      setInitialised(true);
      setMessages([{ role: 'bot', text: "Hi! 👋 I'm Aria, your AI-Solutions assistant. What can I help you with today?" }]);
      setSuggestions(["What services do you offer?", "How do I book a demo?", "How can I contact you?"]);
    }
  };

  const addMessage = (role, text) => {
    setMessages(prev => [...prev, { role, text }]);
  };

  const sendMessage = (text) => {
    setSuggestions([]);
    addMessage('user', text);
    setTimeout(() => {
      const reply = getReply(text);
      addMessage('bot', reply.answer);
      setSuggestions(reply.suggestions || []);
    }, 400);
  };

  const handleSend = () => {
    if (!input.trim()) return;
    sendMessage(input.trim());
    setInput('');
  };

  return (
    <>
      <button className="chat-fab" onClick={() => open ? setOpen(false) : openChat()} title="Chat with Aria">
        {open ? '✕' : '💬'}
      </button>

      <div className={`chat-window ${open ? 'open' : ''}`}>
        <div className="chat-header">
          <div className="chat-header-info">
            <div className="chat-avatar">🤖</div>
            <div>
              <strong>Aria</strong>
              <span>AI-Solutions Virtual Assistant</span>
            </div>
          </div>
          <button className="chat-close" onClick={() => setOpen(false)}>✕</button>
        </div>

        <div className="chat-messages">
          {messages.map((m, i) => (
            <div key={i} className={`msg ${m.role}`} style={{ whiteSpace: 'pre-line' }}>{m.text}</div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {suggestions.length > 0 && (
          <div className="chat-suggestions">
            {suggestions.map((s, i) => (
              <button key={i} className="suggestion" onClick={() => sendMessage(s)}>{s}</button>
            ))}
          </div>
        )}

        <div className="chat-input-row">
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSend()}
            placeholder="Type a message..."
          />
          <button className="chat-send" onClick={handleSend}>➤</button>
        </div>
      </div>
    </>
  );
}

export default Chatbot;
