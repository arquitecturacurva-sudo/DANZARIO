import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { getReply } from '../chatbot/engine';
import type { Reply } from '../chatbot/engine';
import { luna, whatsappUrl } from '../data/luna';
import { ExternalLink } from './ExternalLink';
import { Icon } from './Icon';
import { Img } from './Img';

type Message = Reply & { id: number; role: 'user' | 'assistant' };

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const [pending, setPending] = useState(false);
  const [messages, setMessages] = useState<Message[]>([{ id: 0, role: 'assistant', text: luna.chat.greeting }]);
  const choices = messages.filter(message => message.role === 'assistant').at(-1);
  const dialog = useRef<HTMLDialogElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const busy = useRef(false);
  const mounted = useRef(false);
  const nextId = useRef(1);

  useEffect(() => { mounted.current = true; return () => { mounted.current = false; }; }, []);

  useEffect(() => {
    if (!open) { dialog.current?.close(); return; }
    dialog.current?.showModal();
    input.current?.focus({ preventScroll: true });
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
      dialog.current?.close();
      launcher.current?.focus({ preventScroll: true });
    };
  }, [open]);

  useEffect(() => {
    if (open && log.current) log.current.scrollTop = messages.length === 1 ? 0 : log.current.scrollHeight;
  }, [messages, pending, open]);

  async function send(value: string) {
    const text = value.trim().slice(0, 500);
    if (!text || busy.current) return;
    busy.current = true;
    setDraft('');
    setMessages((current) => [...current, { id: nextId.current++, role: 'user', text }]);
    setPending(true);
    try {
      const reply = await getReply(text);
      if (mounted.current) setMessages((current) => [...current, { ...reply, id: nextId.current++, role: 'assistant' }]);
    } catch {
      if (mounted.current) setMessages((current) => [...current, {
        id: nextId.current++, role: 'assistant', text: luna.chat.error,
        action: { label: luna.chat.whatsappCta, href: whatsappUrl(`${luna.chat.fallbackMessage}${text}`) },
      }]);
    } finally {
      busy.current = false;
      if (mounted.current) setPending(false);
    }
  }

  function onSubmit(event: FormEvent) { event.preventDefault(); void send(draft); }

  return <>
    <button ref={launcher} className="chat-launcher" onClick={() => setOpen(true)} aria-label={luna.chat.open} aria-haspopup="dialog" aria-expanded={open} aria-controls="luna-chat">
      <span className="launcher-label">{luna.chat.launcher}<Icon name="chat" size={17} /></span>
      <span className="launcher-avatar"><Img src={luna.images.botAvatar} alt="" variant="avatar" className="bot-photo" /><span className="launcher-spark"><Icon name="spark" size={14} /></span></span>
    </button>
    <dialog ref={dialog} id="luna-chat" className="chat-dialog" aria-labelledby="chat-title" aria-describedby="chat-description" onCancel={(event) => { event.preventDefault(); setOpen(false); }} onClose={() => setOpen(false)} onClick={(event) => { if (event.target === event.currentTarget) setOpen(false); }}>
      <div className="chat-panel">
        <header className="chat-header">
          <Img src={luna.images.botAvatar} alt="" variant="avatar" className="chat-avatar bot-photo" />
          <div><h2 id="chat-title">{luna.chat.name}</h2><p><span className="status-dot" />{luna.chat.status}</p></div>
          <button className="ohf-icon-btn icon-button chat-close" onClick={() => setOpen(false)} aria-label={luna.chat.close}><Icon name="close" /></button>
        </header>
        <div className="chat-banner"><Icon name="spark" size={16} /><span>{luna.chat.subtitle}</span></div>
        <div ref={log} className="chat-log" role="log" aria-label="Conversación con el asistente" aria-live="polite" aria-relevant="additions text" tabIndex={0}>
          <p className="eyebrow chat-intro">{luna.chat.intro}</p>
          {messages.map((message) => <div key={message.id} className={`message message-${message.role}`}>
            <span className="sr-only">{message.role === 'user' ? luna.chat.you : luna.chat.name}: </span>
            {message.text.split('\n\n').map((paragraph, index) => <p key={index}>{paragraph}</p>)}
            {message.action ? <ExternalLink href={message.action.href} className="chat-whatsapp"><Icon name={message.action.kind === 'form' ? 'arrow' : 'whatsapp'} size={18} />{message.action.label}<Icon name="arrow" size={14} /></ExternalLink> : null}
          </div>)}
          {pending ? <div className="typing-indicator" role="status"><span /><span /><span /><span className="sr-only">{luna.chat.typing}</span></div> : null}
        </div>
        <div key={choices?.id} className="quick-replies" aria-label="Preguntas frecuentes">
          {(choices?.suggestions ?? (choices?.id === 0 ? luna.chat.welcomeReplies : luna.chat.quickReplies)).map((label) => <button className="ohf-chip" key={label} onClick={() => void send(label)} aria-disabled={pending}>{label}</button>)}
        </div>
        <form className="chat-form" onSubmit={onSubmit}>
          <label className="sr-only" htmlFor="chat-input">{luna.chat.placeholder}</label>
          <input className="ohf-input" ref={input} id="chat-input" type="text" autoComplete="off" placeholder={luna.chat.placeholder} maxLength={500} value={draft} onChange={(event) => setDraft(event.target.value)} enterKeyHint="send" />
          <button type="submit" aria-label={luna.chat.send} aria-disabled={pending || !draft.trim()}><Icon name="send" size={21} /></button>
        </form>
        <p id="chat-description" className="chat-disclaimer">{luna.chat.disclaimer}</p>
      </div>
    </dialog>
  </>;
}
