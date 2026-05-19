import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Sparkles } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  sender: 'bot' | 'user';
  timestamp: Date;
  quickReplies?: string[];
}

const BOT_KNOWLEDGE: { keywords: string[]; response: string; quickReplies?: string[] }[] = [
  {
    keywords: ['hello', 'hi', 'hey', 'good morning', 'good evening', 'greet', 'start'],
    response: "Welcome to LuxeGold & Diamonds! ✨ I'm Aurelia, your personal luxury concierge. How may I assist you today? Whether you need help with our collections, pricing, boutique appointments, or delivery — I'm here for you.",
    quickReplies: ['View Collections', 'Promo Codes', 'Book Appointment', 'Shipping Info'],
  },
  {
    keywords: ['ring', 'rings', 'engagement', 'solitaire', 'band', 'wedding'],
    response: "Our ring collection is truly exceptional 💍 Highlights include:\n\n• **Aurelia Solitaire** — 2.0ct GIA Diamond, Platinum 950 — $12,500\n• **Helena Marquise Bridal Band** — 3.2ctw, 18K Yellow Gold — $8,800 (On Offer: $7,900)\n• **Gilded Royalty Cushion Cut** — 2.2ct Rose Gold Halo — $15,400\n\nAll rings are GIA certified and conflict-free. Would you like to view any specific ring?",
    quickReplies: ['Aurelia Solitaire', 'Helena Bridal Band', 'Book a Fitting'],
  },
  {
    keywords: ['necklace', 'necklaces', 'pendant', 'choker', 'chain', 'collar'],
    response: "Our necklace collection is breathtaking 🌟 Featured pieces:\n\n• **Empress Radiant Diamond Necklace** — 17.9ctw, 18K Gold — $45,000 (Limited Edition)\n• **Celestial Pearl & Marquise Choker** — South Sea Pearls + Diamonds — $32,000\n\nBoth pieces are available for private viewing at any of our boutiques.",
    quickReplies: ['Empress Radiant', 'Celestial Choker', 'Private Viewing'],
  },
  {
    keywords: ['earring', 'earrings', 'drop', 'stud', 'hoop'],
    response: "Our earring collection features architectural elegance 👂✨\n\n• **Elysian Emerald Cut Drop Earrings** — 3.8ctw, Platinum 950 — $18,200 (New Arrival)\n\nThese feature flawless matched emerald-cut diamonds in geometric platinum settings. A GIA certified matched pair.",
    quickReplies: ['View Earrings', 'Book Appointment', 'Promo Codes'],
  },
  {
    keywords: ['bracelet', 'bracelets', 'bangle', 'tennis', 'cuff'],
    response: "Our bracelet collection is the epitome of wrist luxury 💎\n\n• **Seraphina Classic Diamond Bracelet** — 6.5ctw, 18K Rose Gold — $22,000 (Offer: $19,500)\n• **Imperial Rose Gold Diamond Bangle** — 4.5ctw Princess Cut — $14,500\n\nBoth feature secure locking clasps for all-day wear.",
    quickReplies: ['Seraphina Bracelet', 'Imperial Bangle', 'Add to Cart'],
  },
  {
    keywords: ['promo', 'discount', 'coupon', 'code', 'offer', 'deal', 'save', 'off'],
    response: "Here are our exclusive promo codes 🎁\n\n• **ROYALTY10** — 10% OFF your entire order (Expires Jun 30)\n• **FOREVER1500** — $1,500 OFF bridal band sets (Expires Aug 31)\n• **PLATINUMELEVATE** — $500 OFF Platinum 950 commissions (Expires Jul 15)\n\nJust paste the code at checkout to apply your discount!",
    quickReplies: ['Shop Now', 'Bridal Collection', 'Book Appointment'],
  },
  {
    keywords: ['price', 'cost', 'how much', 'expensive', 'affordable', 'budget'],
    response: "Our collection ranges from $8,800 to $45,000 💰\n\n• **Starting from**: $7,900 (Helena Band with ROYALTY10 code)\n• **Most Popular**: Aurelia Solitaire at $12,500\n• **Premium**: Empress Radiant Necklace at $45,000\n\nWe also offer flexible private financing — contact our boutique for details.",
    quickReplies: ['View All Products', 'Apply Promo Code', 'Contact Boutique'],
  },
  {
    keywords: ['gia', 'certified', 'certificate', 'authentic', 'real', 'genuine', 'conflict free'],
    response: "Every piece from LuxeGold & Diamonds is 100% authentic 🛡️\n\n• All center diamonds carry **GIA Certification** (Gemological Institute of America)\n• Every piece is **conflict-free** and ethically sourced\n• Each item comes with an official **LuxeGold Certificate of Authenticity**\n• We are a **GIA Registered Jeweler**\n\nYou can verify your certificate at gia.edu using the report number.",
    quickReplies: ['Learn More', 'View Products', 'Contact Us'],
  },
  {
    keywords: ['shipping', 'delivery', 'ship', 'deliver', 'arrive', 'how long', 'dispatch'],
    response: "We offer two premium delivery options 🚚\n\n• **Standard Concierge Delivery**: $75 — 5-7 business days\n• **Express Priority Delivery**: $250 — 1-2 business days\n\nAll orders are shipped in tamper-evident packaging with full insurance coverage and real-time tracking. High-value orders above $25,000 qualify for complimentary armed courier.",
    quickReplies: ['Place an Order', 'Track Order', 'Contact Support'],
  },
  {
    keywords: ['return', 'refund', 'exchange', 'policy', 'warranty'],
    response: "Your satisfaction is guaranteed 💯\n\n• **30-day return policy** on all standard items\n• **Lifetime warranty** on craftsmanship defects\n• **Free re-sizing** within the first 6 months\n• **Complimentary cleaning** at any boutique annually\n\nCustom/bespoke orders are non-refundable but covered under our lifetime craftsmanship guarantee.",
    quickReplies: ['Shop Now', 'Contact Boutique', 'Book Appointment'],
  },
  {
    keywords: ['store', 'boutique', 'location', 'visit', 'where', 'address', 'london', 'new york', 'paris', 'nyc'],
    response: "We have 3 exclusive boutiques worldwide 🌍\n\n📍 **London Mayfair** — 28 Bond Street, W1S 2RY\n📞 +44 20 7946 0958\n\n📍 **New York Fifth Avenue** — 712 Fifth Ave, NY 10019\n📞 +1 212 555 0192\n\n📍 **Paris Place Vendôme** — 12 Place Vendôme, 75001\n📞 +33 1 42 27 89 54\n\nAll boutiques offer private VIP viewing suites!",
    quickReplies: ['Book Appointment', 'Get Directions', 'Call Boutique'],
  },
  {
    keywords: ['appointment', 'book', 'schedule', 'visit', 'consultation', 'viewing', 'private'],
    response: "We'd love to welcome you to one of our private showrooms ✨\n\nYou can book a personal consultation for:\n• Private Diamond Viewing\n• Bridal Styling Session\n• Custom Design Consultation\n• GIA Appraisal & Valuation\n\nSimply go to our **Store Locator** or **Bridal Collection** page and fill the appointment form — it takes less than 2 minutes!",
    quickReplies: ['Book Now', 'View Stores', 'Bridal Collection'],
  },
  {
    keywords: ['bridal', 'wedding', 'bride', 'groom', 'engagement', 'proposal'],
    response: "Congratulations on your special journey! 💍💒\n\nOur Bridal Concierge service includes:\n• Personalized bridal consultations\n• Matching engagement + wedding band sets\n• Custom engraving & inscription\n• Complimentary champagne private viewings\n\nUse code **FOREVER1500** for $1,500 off matching bridal sets. Visit our **Bridal Collection** page to book your consultation!",
    quickReplies: ['Bridal Collection', 'Apply FOREVER1500', 'Book Consultation'],
  },
  {
    keywords: ['gold', '18k', 'platinum', 'rose gold', 'white gold', 'material', 'metal'],
    response: "We offer three premium metal options 🥇\n\n• **Platinum 950** — 95% pure platinum, hypoallergenic, most durable\n• **18K Yellow Gold** — 75% pure gold, warm classic tone\n• **18K Rose Gold** — 75% gold with copper alloy, romantic blush tone\n• **18K White Gold** — 75% gold with rhodium plating, cool silver tone\n\nAll metals are hallmarked and come with a purity certificate.",
    quickReplies: ['View Platinum Pieces', 'View Gold Pieces', 'Contact Us'],
  },
  {
    keywords: ['diamond', 'carat', 'clarity', 'cut', 'color', 'vvs', 'vs', 'quality'],
    response: "We source only the finest diamonds 💎\n\nOur diamond quality standards:\n• **Cut**: Excellent to Ideal grade only\n• **Color**: D to H (Colorless to Near Colorless)\n• **Clarity**: FL to VS2\n• **Carat**: 0.5ct to 5.5ct center stones\n\nEvery diamond is GIA certified with an individual report number you can verify online.",
    quickReplies: ['View Diamond Pieces', 'GIA Certification', 'Book Viewing'],
  },
  {
    keywords: ['payment', 'pay', 'credit card', 'finance', 'installment', 'emi'],
    response: "We accept all major payment methods 💳\n\n• Visa, Mastercard, American Express\n• Bank Wire Transfer (preferred for high-value orders)\n• Private financing available (contact boutique)\n• All transactions are SSL encrypted and fully insured\n\nHigh-value orders above $20,000 may require ID verification for security.",
    quickReplies: ['Place Order', 'Contact Boutique', 'View Products'],
  },
  {
    keywords: ['custom', 'bespoke', 'personalize', 'design', 'engrave', 'inscription', 'commission'],
    response: "We offer a fully bespoke design service ✍️✨\n\n• Design your dream piece with our master goldsmiths\n• Choose your diamond, metal, and setting style\n• Personal engraving and laser inscription available\n• Typical turnaround: 6-8 weeks\n• Starts from $5,000 for custom commissions\n\nBook a **Custom Design Consultation** at any boutique to get started!",
    quickReplies: ['Book Consultation', 'View Stores', 'Contact Us'],
  },
  {
    keywords: ['help', 'support', 'contact', 'question', 'assist', 'service'],
    response: "I'm here to help! 😊 Here's how you can reach us:\n\n• **Chat**: You're already here! Ask me anything\n• **London**: +44 20 7946 0958\n• **New York**: +1 212 555 0192\n• **Paris**: +33 1 42 27 89 54\n• **Email**: concierge@luxegold.com\n\nOur team is available Mon-Sat 10AM-7PM in all time zones.",
    quickReplies: ['Book Appointment', 'View Products', 'Promo Codes'],
  },
  {
    keywords: ['thank', 'thanks', 'great', 'perfect', 'awesome', 'wonderful', 'bye', 'goodbye'],
    response: "It's been a pleasure assisting you! ✨\n\nAt LuxeGold & Diamonds, every interaction is as precious as our jewels. Feel free to return anytime you have questions.\n\n💛 *Wear your luxury with confidence.*",
    quickReplies: ['View Collections', 'Book Appointment', 'Apply Promo Code'],
  },
];

const DEFAULT_RESPONSE = {
  text: "I'm not sure I fully understand your question 🤔 Let me connect you with our expert concierge team. In the meantime, here are some popular topics I can help with:",
  quickReplies: ['Products & Pricing', 'Promo Codes', 'Store Locations', 'Shipping & Returns'],
};

function getBotResponse(input: string): { text: string; quickReplies?: string[] } {
  const lower = input.toLowerCase();
  for (const entry of BOT_KNOWLEDGE) {
    if (entry.keywords.some((kw) => lower.includes(kw))) {
      return { text: entry.response, quickReplies: entry.quickReplies };
    }
  }
  return DEFAULT_RESPONSE;
}

const QUICK_TOPIC_MAP: Record<string, string> = {
  'View Collections': 'Tell me about your jewelry collections',
  'Promo Codes': 'Do you have any promo codes or discounts?',
  'Book Appointment': 'I want to book an appointment',
  'Shipping Info': 'What are your shipping and delivery options?',
  'View Products': 'Show me your products',
  'Bridal Collection': 'Tell me about bridal and engagement rings',
  'Store Locations': 'Where are your boutiques located?',
  'Shipping & Returns': 'Tell me about shipping and return policy',
  'Products & Pricing': 'What are your products and prices?',
  'Contact Boutique': 'How do I contact your boutique?',
  'Contact Us': 'How can I contact LuxeGold?',
  'GIA Certification': 'Tell me about GIA certification',
  'View Diamond Pieces': 'Show me diamond jewelry',
  'Apply Promo Code': 'How do I apply a promo code?',
  'Apply FOREVER1500': 'Tell me about the FOREVER1500 bridal discount',
  'Book Now': 'I want to book an appointment at a boutique',
  'Book Consultation': 'I want to book a custom design consultation',
  'Book a Fitting': 'I want to book a ring fitting',
  'View Stores': 'Show me your store locations',
  'Private Viewing': 'I want to arrange a private viewing',
};

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '0',
      text: "Welcome to LuxeGold & Diamonds! ✨ I'm **Aurelia**, your personal luxury concierge. How may I assist you today?",
      sender: 'bot',
      timestamp: new Date(),
      quickReplies: ['View Collections', 'Promo Codes', 'Book Appointment', 'Shipping Info'],
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [hasUnread, setHasUnread] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  useEffect(() => {
    if (isOpen) {
      setHasUnread(false);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      text: text.trim(),
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    const delay = 800 + Math.random() * 700;
    setTimeout(() => {
      const resolved = text in QUICK_TOPIC_MAP ? QUICK_TOPIC_MAP[text] : text;
      const resp = getBotResponse(resolved);
      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        text: resp.text,
        sender: 'bot',
        timestamp: new Date(),
        quickReplies: resp.quickReplies,
      };
      setIsTyping(false);
      setMessages((prev) => [...prev, botMsg]);
    }, delay);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') sendMessage(inputValue);
  };

  const formatText = (text: string) => {
    return text.split('\n').map((line, i) => {
      const formatted = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
      return (
        <span key={i}>
          <span dangerouslySetInnerHTML={{ __html: formatted }} />
          {i < text.split('\n').length - 1 && <br />}
        </span>
      );
    });
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen((o) => !o)}
        style={{
          position: 'fixed',
          bottom: '28px',
          right: '28px',
          zIndex: 1000,
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #755b00, #c9a84c)',
          color: '#fff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 8px 30px rgba(201,168,76,0.5)',
          border: 'none',
          cursor: 'pointer',
          transition: 'transform 0.3s ease, box-shadow 0.3s ease',
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLButtonElement).style.transform = 'scale(1.12)';
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLButtonElement).style.transform = 'scale(1)';
        }}
        title="Chat with Aurelia"
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
        {hasUnread && !isOpen && (
          <span style={{
            position: 'absolute',
            top: '6px',
            right: '6px',
            width: '14px',
            height: '14px',
            borderRadius: '50%',
            background: '#7b5455',
            border: '2px solid white',
          }} />
        )}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div style={{
          position: 'fixed',
          bottom: '100px',
          right: '28px',
          zIndex: 999,
          width: '360px',
          maxHeight: '560px',
          display: 'flex',
          flexDirection: 'column',
          borderRadius: '16px',
          overflow: 'hidden',
          boxShadow: '0 20px 60px rgba(0,0,0,0.18)',
          border: '1px solid rgba(201,168,76,0.2)',
          animation: 'fadeIn 0.3s ease',
          background: '#fff',
        }}>
          {/* Header */}
          <div style={{
            background: 'linear-gradient(135deg, #755b00, #c9a84c)',
            padding: '16px 20px',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
          }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <Sparkles size={20} color="#fff" />
            </div>
            <div>
              <div style={{ color: '#fff', fontWeight: 700, fontSize: '0.95rem' }}>Aurelia</div>
              <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#90ee90', display: 'inline-block' }} />
                LuxeGold AI Concierge · Online
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} style={{ marginLeft: 'auto', color: 'rgba(255,255,255,0.8)', background: 'none', border: 'none', cursor: 'pointer', padding: '4px' }}>
              <X size={18} />
            </button>
          </div>

          {/* Messages */}
          <div style={{
            flex: 1,
            overflowY: 'auto',
            padding: '16px',
            background: '#fef9f1',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            maxHeight: '360px',
          }}>
            {messages.map((msg) => (
              <div key={msg.id} style={{ display: 'flex', flexDirection: 'column', alignItems: msg.sender === 'user' ? 'flex-end' : 'flex-start', gap: '6px' }}>
                <div style={{
                  maxWidth: '82%',
                  padding: '10px 14px',
                  borderRadius: msg.sender === 'user' ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                  background: msg.sender === 'user' ? 'linear-gradient(135deg, #755b00, #c9a84c)' : '#fff',
                  color: msg.sender === 'user' ? '#fff' : '#1d1c17',
                  fontSize: '0.875rem',
                  lineHeight: '1.5',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                  border: msg.sender === 'bot' ? '1px solid rgba(208,197,178,0.4)' : 'none',
                  whiteSpace: 'pre-wrap',
                }}>
                  {formatText(msg.text)}
                </div>
                {msg.quickReplies && msg.sender === 'bot' && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', maxWidth: '90%' }}>
                    {msg.quickReplies.map((qr) => (
                      <button
                        key={qr}
                        onClick={() => sendMessage(qr)}
                        style={{
                          fontSize: '0.75rem',
                          padding: '5px 12px',
                          borderRadius: '20px',
                          border: '1px solid #c9a84c',
                          background: 'transparent',
                          color: '#755b00',
                          cursor: 'pointer',
                          fontWeight: 500,
                          transition: 'all 0.2s',
                        }}
                        onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = '#755b00'; (e.currentTarget as HTMLButtonElement).style.color = '#fff'; }}
                        onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = 'transparent'; (e.currentTarget as HTMLButtonElement).style.color = '#755b00'; }}
                      >
                        {qr}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* Typing indicator */}
            {isTyping && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{
                  padding: '10px 16px',
                  background: '#fff',
                  borderRadius: '16px 16px 16px 4px',
                  border: '1px solid rgba(208,197,178,0.4)',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                  display: 'flex',
                  gap: '4px',
                  alignItems: 'center',
                }}>
                  {[0, 1, 2].map((i) => (
                    <span key={i} style={{
                      width: '7px',
                      height: '7px',
                      borderRadius: '50%',
                      background: '#c9a84c',
                      display: 'inline-block',
                      animation: `typingBounce 1.2s ease infinite`,
                      animationDelay: `${i * 0.2}s`,
                    }} />
                  ))}
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div style={{
            padding: '12px 16px',
            background: '#fff',
            borderTop: '1px solid rgba(208,197,178,0.4)',
            display: 'flex',
            gap: '8px',
            alignItems: 'center',
          }}>
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask me anything..."
              style={{
                flex: 1,
                padding: '10px 14px',
                borderRadius: '24px',
                border: '1px solid rgba(208,197,178,0.6)',
                background: '#fef9f1',
                fontSize: '0.875rem',
                outline: 'none',
                color: '#1d1c17',
              }}
            />
            <button
              onClick={() => sendMessage(inputValue)}
              disabled={!inputValue.trim()}
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: inputValue.trim() ? 'linear-gradient(135deg, #755b00, #c9a84c)' : '#e0d9ce',
                color: '#fff',
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: inputValue.trim() ? 'pointer' : 'not-allowed',
                transition: 'background 0.2s',
                flexShrink: 0,
              }}
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes typingBounce {
          0%, 60%, 100% { transform: translateY(0); }
          30% { transform: translateY(-5px); }
        }
      `}</style>
    </>
  );
}
