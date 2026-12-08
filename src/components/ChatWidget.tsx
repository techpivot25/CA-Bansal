import { useState, useRef, useEffect, FormEvent } from 'react';
import {
  X,
  Send,
  AlertCircle,
  CheckCircle2,
  Mail,
  RotateCcw,
  Loader2,
  ChevronRight,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { FIRM_CONFIG, PRACTICE_AREAS } from '../data/firmData';
import { EDITORIAL_EASE } from './MotionPrimitives';

interface LeadFormState {
  name: string;
  email: string;
  company: string;
  mobile: string;
  service: string;
}

interface LeadErrors {
  name?: string;
  email?: string;
  company?: string;
  mobile?: string;
  service?: string;
  submit?: string;
}

interface LeadDeliveryStatus {
  leadId: string;
  recipient: string;
  delivered: boolean;
  provider: string;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}

const SESSION_STORAGE_KEY = 'bansal_bbc_chat_session_v1';
const BOT_IMAGE_SRC = '/assets/aistudio/agent_bd6c778d.png';

function buildLeadMailtoHref(lead: LeadFormState, leadId: string): string {
  const subject = encodeURIComponent(
    `[cabansal.in Chatbot Lead ${leadId}] ${lead.service} — ${lead.name} (${lead.company})`
  );
  const body = encodeURIComponent(
    `Lead Reference: ${leadId}\nName: ${lead.name}\nCompany / Entity: ${lead.company}\nEmail: ${lead.email}\nMobile: ${lead.mobile}\nService Selected: ${lead.service}\n\nSubmitted via BANSAL B & CO. Website Practice Desk Chatbot.`
  );
  return `mailto:${FIRM_CONFIG.email}?subject=${subject}&body=${body}`;
}

function getQuickPrompts(service: string): string[] {
  if (service.includes('Audit')) {
    return [
      'What documents are needed for a Tax Audit u/s 44AB?',
      'Which entities require statutory audit & CARO reporting?',
      'How do I schedule an audit review with CA Bhushpinder Bansal?',
    ];
  }
  if (service.includes('GST')) {
    return [
      'How should we handle GSTR-2B ITC mismatches?',
      'What is the GSTR-9 / 9C annual compliance checklist?',
      'How does your firm assist with ASMT-10 or DRC-01 notices?',
    ];
  }
  if (service.includes('Direct Tax')) {
    return [
      'How should we prepare for faceless scrutiny u/s 143(3)?',
      'New vs Old tax regime considerations for FY 2025-26',
      'What are key TDS return and Form 26AS checks?',
    ];
  }
  return [
    `What does ${service} engagement cover?`,
    'Which regional hubs do you serve across North India?',
    'How can we schedule a consultation with CA Bhushpinder Bansal?',
  ];
}

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [formState, setFormState] = useState<LeadFormState>({
    name: '',
    email: '',
    company: '',
    mobile: '',
    service: '',
  });
  const [errors, setErrors] = useState<LeadErrors>({});
  const [isSubmittingLead, setIsSubmittingLead] = useState(false);

  const [activeLead, setActiveLead] = useState<LeadFormState | null>(null);
  const [leadDelivery, setLeadDelivery] = useState<LeadDeliveryStatus | null>(null);

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [isSendingMessage, setIsSendingMessage] = useState(false);
  const [chatError, setChatError] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(SESSION_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as {
          lead?: LeadFormState;
          delivery?: LeadDeliveryStatus;
          messages?: ChatMessage[];
        };
        if (parsed.lead?.name && parsed.lead?.email && parsed.delivery) {
          setActiveLead(parsed.lead);
          setFormState(parsed.lead);
          setLeadDelivery(parsed.delivery);
          if (Array.isArray(parsed.messages) && parsed.messages.length > 0) {
            setMessages(parsed.messages);
          }
        }
      }
    } catch {
      // Ignore storage read errors
    }
  }, []);

  useEffect(() => {
    if (!activeLead || !leadDelivery) return;
    try {
      sessionStorage.setItem(
        SESSION_STORAGE_KEY,
        JSON.stringify({
          lead: activeLead,
          delivery: leadDelivery,
          messages,
        })
      );
    } catch {
      // Ignore storage write errors
    }
  }, [activeLead, leadDelivery, messages]);

  useEffect(() => {
    if (isOpen && activeLead) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isSendingMessage, isOpen, activeLead]);

  const validateIntake = (): LeadErrors => {
    const next: LeadErrors = {};
    if (!formState.name.trim() || formState.name.trim().length < 2) {
      next.name = 'Enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email.trim())) {
      next.email = 'Enter a valid email address.';
    }
    if (!formState.company.trim() || formState.company.trim().length < 2) {
      next.company = 'Enter your company or entity name.';
    }
    const cleanedMobile = formState.mobile.replace(/[\s\-()]/g, '');
    if (!/^\+?\d{10,14}$/.test(cleanedMobile)) {
      next.mobile = 'Enter a valid 10-digit mobile number.';
    }
    if (!formState.service) {
      next.service = 'Select a service area.';
    }
    return next;
  };

  const handleLeadSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validation = validateIntake();
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    setErrors({});
    setIsSubmittingLead(true);

    const payload: LeadFormState = {
      name: formState.name.trim(),
      email: formState.email.trim(),
      company: formState.company.trim(),
      mobile: formState.mobile.trim(),
      service: formState.service,
    };

    try {
      const response = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const contentType = response.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        throw new Error('Lead service endpoint did not return JSON.');
      }

      const data = (await response.json()) as {
        ok?: boolean;
        leadId?: string;
        recipient?: string;
        delivered?: boolean;
        provider?: string;
        error?: string;
      };

      if (!response.ok && !data.leadId) {
        setErrors({ submit: data.error || 'Unable to register your inquiry. Please check your details.' });
        setIsSubmittingLead(false);
        return;
      }

      const delivery: LeadDeliveryStatus = {
        leadId: data.leadId || `BBC-${Date.now().toString(36).toUpperCase()}`,
        recipient: data.recipient || FIRM_CONFIG.email,
        delivered: Boolean(data.delivered),
        provider: data.provider || 'none',
      };

      setActiveLead(payload);
      setLeadDelivery(delivery);
      setMessages([
        {
          id: 'welcome-1',
          role: 'assistant',
          text: `Welcome, ${payload.name}. Your inquiry for ${payload.service} (${payload.company}) has been logged for our desk at ${delivery.recipient}. How may I assist you with informational guidance today?`,
        },
      ]);
    } catch {
      const fallbackLeadId = `BBC-${Date.now().toString(36).toUpperCase()}`;
      setActiveLead(payload);
      setLeadDelivery({
        leadId: fallbackLeadId,
        recipient: FIRM_CONFIG.email,
        delivered: false,
        provider: 'mailto',
      });
      setMessages([
        {
          id: 'welcome-1',
          role: 'assistant',
          text: `Welcome, ${payload.name}. Your consultation details for ${payload.service} (${payload.company}) are recorded below. Use the direct email link above to send via your mail app, or ask your question here.`,
        },
      ]);
    } finally {
      setIsSubmittingLead(false);
    }
  };

  const sendMessageToAssistant = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || !activeLead || isSendingMessage) return;

    setChatError(null);
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const updatedHistory = [...messages, userMsg];
    setMessages(updatedHistory);
    setInputText('');
    setIsSendingMessage(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lead: activeLead,
          message: trimmed,
          history: messages.map((m) => ({ role: m.role, text: m.text })),
        }),
      });

      const contentType = response.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        throw new Error(
          'Live AI chat requires the Node.js server endpoint. Please call +91 62842 24772 or email audits.bansalbco@gmail.com.'
        );
      }

      const data = (await response.json()) as { reply?: string; error?: string };
      if (!response.ok || !data.reply) {
        throw new Error(
          data.error ||
            'Unable to reach the Practice Desk assistant right now. Please try again or email audits.bansalbco@gmail.com.'
        );
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          role: 'assistant',
          text: data.reply as string,
        },
      ]);
    } catch (err) {
      setChatError(
        err instanceof Error
          ? err.message
          : 'Unable to send your message. Please try again.'
      );
    } finally {
      setIsSendingMessage(false);
    }
  };

  const handleChatFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessageToAssistant(inputText);
  };

  const handleResetLead = () => {
    setActiveLead(null);
    setLeadDelivery(null);
    setMessages([]);
    setChatError(null);
    try {
      sessionStorage.removeItem(SESSION_STORAGE_KEY);
    } catch {
      // Ignore storage clear errors
    }
  };

  const quickPrompts = activeLead ? getQuickPrompts(activeLead.service) : [];

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end print:hidden">
      <AnimatePresence>
        {isOpen && (
          <motion.section
            initial={{ opacity: 0, y: 14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
            aria-label="BANSAL B & CO. Consultation Chat"
            className="mb-3 w-[calc(100vw-2rem)] sm:w-[400px] max-h-[82vh] bg-white border border-[#D8E2EE] rounded-lg shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Chat Header */}
            <div className="bg-[#0F2B4C] text-white px-4 py-3.5 flex items-center justify-between gap-3 shrink-0 border-b border-[#1E4E7F]">
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={BOT_IMAGE_SRC}
                  alt="Practice Desk Assistant"
                  className="w-14 h-10 object-contain shrink-0 drop-shadow-[0_4px_8px_rgba(0,0,0,0.28)]"
                />
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#E6B865] truncate">
                    {FIRM_CONFIG.firmName}
                  </p>
                  <h2 className="font-display text-sm font-bold text-white truncate">
                    Practice Desk &amp; Intake
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close chat assistant"
                className="w-9 h-9 rounded flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10 transition-colors shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Stage 1: Mandatory Intake Form Before Chat */}
            {!activeLead ? (
              <form
                onSubmit={handleLeadSubmit}
                noValidate
                className="p-4 sm:p-5 space-y-3.5 overflow-y-auto bg-[#F8FAFC]"
              >
                <div className="bg-[#EEF4FA] border border-[#D8E2EE] rounded p-3">
                  <p className="text-xs font-semibold text-[#0F2B4C]">
                    Complete Your Details to Begin Chat
                  </p>
                  <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                    Your inquiry is forwarded to{' '}
                    <span className="font-medium text-[#0F2B4C]">{FIRM_CONFIG.email}</span> so our partner desk has engagement context.
                  </p>
                </div>

                {errors.submit && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded text-xs text-red-700 flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{errors.submit}</span>
                  </div>
                )}

                <div>
                  <label htmlFor="chat-lead-name" className="block text-xs font-semibold text-[#0F2B4C] mb-1">
                    Full Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="chat-lead-name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="e.g., Anurag Garg"
                    className="w-full px-3 py-2 text-sm text-[#0F2B4C] bg-white border border-[#C7D6E8] rounded focus:outline-none focus:border-[#0F2B4C]"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-red-700">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="chat-lead-email" className="block text-xs font-semibold text-[#0F2B4C] mb-1">
                    Email Address <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="chat-lead-email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    placeholder="name@company.in"
                    className="w-full px-3 py-2 text-sm text-[#0F2B4C] bg-white border border-[#C7D6E8] rounded focus:outline-none focus:border-[#0F2B4C]"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-700">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="chat-lead-company" className="block text-xs font-semibold text-[#0F2B4C] mb-1">
                    Company / Entity Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="chat-lead-company"
                    type="text"
                    required
                    value={formState.company}
                    onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                    placeholder="e.g., Northern Steels Pvt. Ltd."
                    className="w-full px-3 py-2 text-sm text-[#0F2B4C] bg-white border border-[#C7D6E8] rounded focus:outline-none focus:border-[#0F2B4C]"
                  />
                  {errors.company && (
                    <p className="mt-1 text-xs text-red-700">{errors.company}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="chat-lead-mobile" className="block text-xs font-semibold text-[#0F2B4C] mb-1">
                      Mobile Number <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="chat-lead-mobile"
                      type="tel"
                      required
                      value={formState.mobile}
                      onChange={(e) => setFormState({ ...formState, mobile: e.target.value })}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full px-3 py-2 text-sm text-[#0F2B4C] bg-white border border-[#C7D6E8] rounded tabular-nums focus:outline-none focus:border-[#0F2B4C]"
                    />
                    {errors.mobile && (
                      <p className="mt-1 text-xs text-red-700">{errors.mobile}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="chat-lead-service" className="block text-xs font-semibold text-[#0F2B4C] mb-1">
                      Service Required <span className="text-red-600">*</span>
                    </label>
                    <select
                      id="chat-lead-service"
                      required
                      value={formState.service}
                      onChange={(e) => setFormState({ ...formState, service: e.target.value })}
                      className="w-full px-3 py-2 text-sm text-[#0F2B4C] bg-white border border-[#C7D6E8] rounded focus:outline-none focus:border-[#0F2B4C]"
                    >
                      <option value="">Select service...</option>
                      {PRACTICE_AREAS.map((area) => (
                        <option key={area.id} value={area.title}>
                          {area.title}
                        </option>
                      ))}
                      <option value="General Statutory Inquiry">General Statutory Inquiry</option>
                    </select>
                    {errors.service && (
                      <p className="mt-1 text-xs text-red-700">{errors.service}</p>
                    )}
                  </div>
                </div>

                <p className="text-[11px] text-slate-500 leading-relaxed">
                  Informational intake only; submitting confirms voluntary inquiry under ICAI guidelines.
                </p>

                <button
                  type="submit"
                  disabled={isSubmittingLead}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#0F2B4C] hover:bg-[#1B4D7E] disabled:opacity-60 rounded transition-colors min-h-[44px]"
                >
                  {isSubmittingLead ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      <span>Submitting Lead...</span>
                    </>
                  ) : (
                    <>
                      <span>Start Chat</span>
                      <ChevronRight className="w-4 h-4 text-[#E6B865]" aria-hidden="true" />
                    </>
                  )}
                </button>
              </form>
            ) : (
              /* Stage 2: Active Practice Desk Chat */
              <>
                {/* Lead Summary & Email Trigger Status Strip */}
                <div className="px-4 py-2.5 bg-[#EEF4FA] border-b border-[#D8E2EE] flex items-center justify-between gap-2 shrink-0">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#0F2B4C] truncate">
                      {activeLead.name} · {activeLead.company}
                    </p>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-slate-600 mt-0.5">
                      {leadDelivery?.delivered ? (
                        <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                          <CheckCircle2 className="w-3 h-3 shrink-0" aria-hidden="true" />
                          <span>Lead emailed to {leadDelivery.recipient}</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-slate-600">
                          <Mail className="w-3 h-3 text-[#1B4D7E] shrink-0" aria-hidden="true" />
                          <span>Ref {leadDelivery?.leadId} ·</span>
                          <a
                            href={buildLeadMailtoHref(
                              activeLead,
                              leadDelivery?.leadId || 'CAB-LEAD'
                            )}
                            className="font-semibold text-[#0F2B4C] underline hover:text-[#1B4D7E]"
                          >
                            Send Email to {FIRM_CONFIG.email}
                          </a>
                        </span>
                      )}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleResetLead}
                    title="Update contact details"
                    className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium text-slate-600 hover:text-[#0F2B4C] bg-white border border-[#D8E2EE] rounded shrink-0"
                  >
                    <RotateCcw className="w-3 h-3" aria-hidden="true" />
                    <span>Edit</span>
                  </button>
                </div>

                {/* Chat Thread */}
                <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-white min-h-[260px] max-h-[360px]">
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex items-start gap-2.5 ${
                        msg.role === 'user' ? 'justify-end' : 'justify-start'
                      }`}
                    >
                      {msg.role === 'assistant' && (
                        <img
                          src={BOT_IMAGE_SRC}
                          alt=""
                          aria-hidden="true"
                          className="w-10 h-7 object-contain shrink-0 mt-0.5 drop-shadow-sm"
                        />
                      )}
                      <div
                        className={`max-w-[82%] px-3.5 py-2.5 rounded-md text-xs sm:text-sm leading-relaxed whitespace-pre-wrap ${
                          msg.role === 'user'
                            ? 'bg-[#0F2B4C] text-white'
                            : 'bg-[#F4F7FB] text-[#16263A] border border-[#D8E2EE]'
                        }`}
                      >
                        {msg.text}
                      </div>
                    </div>
                  ))}

                  {/* Suggested Prompts on Fresh Chat */}
                  {messages.length === 1 && !isSendingMessage && (
                    <div className="pt-1 space-y-1.5">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                        Suggested Questions
                      </p>
                      <div className="flex flex-col gap-1.5">
                        {quickPrompts.map((prompt) => (
                          <button
                            key={prompt}
                            type="button"
                            onClick={() => sendMessageToAssistant(prompt)}
                            className="text-left px-3 py-2 text-xs font-medium text-[#0F2B4C] bg-[#EEF4FA] hover:bg-[#dfe9f5] border border-[#D8E2EE] rounded transition-colors"
                          >
                            {prompt}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {isSendingMessage && (
                    <div className="flex items-center gap-2.5 text-xs text-slate-500">
                      <img
                        src={BOT_IMAGE_SRC}
                        alt=""
                        aria-hidden="true"
                        className="w-10 h-7 object-contain shrink-0 drop-shadow-sm"
                      />
                      <div className="px-3.5 py-2 bg-[#F4F7FB] border border-[#D8E2EE] rounded-md inline-flex items-center gap-2">
                        <Loader2 className="w-3.5 h-3.5 animate-spin text-[#1B4D7E]" aria-hidden="true" />
                        <span>Drafting informational response...</span>
                      </div>
                    </div>
                  )}

                  {chatError && (
                    <div className="p-3 bg-red-50 border border-red-200 rounded text-xs text-red-700 flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{chatError}</span>
                    </div>
                  )}

                  <div ref={messagesEndRef} />
                </div>

                {/* Chat Composer */}
                <form
                  onSubmit={handleChatFormSubmit}
                  className="p-3 bg-[#F4F7FB] border-t border-[#D8E2EE] flex items-center gap-2 shrink-0"
                >
                  <input
                    type="text"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder="Ask about audit, tax, GST, or timelines..."
                    aria-label="Type your question"
                    disabled={isSendingMessage}
                    className="flex-1 px-3.5 py-2.5 text-sm text-[#0F2B4C] bg-white border border-[#C7D6E8] rounded focus:outline-none focus:border-[#0F2B4C] disabled:bg-slate-100"
                  />
                  <button
                    type="submit"
                    disabled={!inputText.trim() || isSendingMessage}
                    aria-label="Send message"
                    className="inline-flex items-center justify-center w-11 h-11 rounded bg-[#0F2B4C] hover:bg-[#1B4D7E] disabled:opacity-50 text-white transition-colors shrink-0"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                  </button>
                </form>
              </>
            )}
          </motion.section>
        )}
      </AnimatePresence>

      {/* Frameless Floating Animated Chatbot Mascot */}
      <motion.button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? 'Close Practice Desk chat' : 'Open Practice Desk chat'}
        aria-expanded={isOpen}
        animate={isOpen ? { y: 0 } : { y: [0, -7, 0] }}
        transition={
          isOpen
            ? { duration: 0.2, ease: EDITORIAL_EASE }
            : { duration: 3.2, repeat: Infinity, ease: 'easeInOut' }
        }
        whileHover={{ scale: 1.07, y: -4 }}
        whileTap={{ scale: 0.96 }}
        className="group relative bg-transparent border-0 p-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F2B4C]"
      >
        <img
          src={BOT_IMAGE_SRC}
          alt="Practice Desk Assistant"
          className="w-28 sm:w-36 h-auto object-contain drop-shadow-[0_12px_20px_rgba(15,43,76,0.28)] select-none"
        />
      </motion.button>
    </div>
  );
}
