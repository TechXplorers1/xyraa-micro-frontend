import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

interface Message {
  text: string;
  from: 'bot' | 'user';
}

@Component({
  selector: 'app-chat-bot',
  standalone: true,
  imports: [FormsModule, CommonModule],
  template: `
    <!-- FAB -->
    <button class="chatbot-fab" (click)="toggleChat()" aria-label="Chat with XYRAA">
      @if (isOpen()) {
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
      } @else {
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 21 1.9-5.7a8.5 8.5 0 1 1 3.8 3.8z"/></svg>
      }
    </button>

    <!-- Panel -->
    @if (isOpen()) {
      <div class="chatbot-panel">
        <div class="chatbot-header">
          <div style="display:flex;align-items:center;gap:0.6rem;">
            <div style="width:32px;height:32px;border-radius:50%;background:oklch(1 0 0 / 0.15);display:flex;align-items:center;justify-content:center;">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2a2 2 0 0 1 2 2c0 .74-.4 1.39-1 1.73V7h1a7 7 0 0 1 7 7H3a7 7 0 0 1 7-7h1V5.73A2 2 0 0 1 10 4a2 2 0 0 1 2-2z"/><path d="M3 7v1a7 7 0 0 0 7 7v4"/><path d="M21 7v1a7 7 0 0 1-7 7v4"/></svg>
            </div>
            <div>
              <h4>XYRAA Assistant</h4>
              <span style="font-size:0.7rem;opacity:0.7;">Online · here to help</span>
            </div>
          </div>
          <button (click)="toggleChat()" style="background:none;border:none;color:white;cursor:pointer;opacity:0.7;">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18M6 6l12 12"/></svg>
          </button>
        </div>
        <div class="chatbot-messages" #msgContainer>
          @for (msg of messages(); track $index) {
            <div class="chat-msg" [class.bot]="msg.from === 'bot'" [class.user]="msg.from === 'user'">
              {{ msg.text }}
            </div>
          }
          @if (typing()) {
            <div class="chat-msg bot" style="opacity:0.6;">Typing…</div>
          }
        </div>
        <div class="chatbot-input">
          <input
            type="text"
            [(ngModel)]="inputText"
            (keydown.enter)="sendMessage()"
            placeholder="Ask me anything…"
            aria-label="Message input"
          />
          <button class="btn btn-primary btn-sm" (click)="sendMessage()">Send</button>
        </div>
      </div>
    }
  `,
})
export class ChatBotComponent {
  isOpen = signal(false);
  typing = signal(false);
  inputText = '';
  messages = signal<Message[]>([
    {
      text: "Hi! 👋 I'm XYRAA's assistant. Ask me about our products, delivery, or anything else!",
      from: 'bot',
    },
  ]);

  botReplies: Record<string, string> = {
    delivery: 'We offer discreet nationwide delivery across Nigeria. Orders over ₦30,000 ship free!',
    shipping: 'Orders typically arrive in 2–5 business days. All packaging is 100% discreet.',
    payment: 'We accept card payments, bank transfers, and USSD. All transactions are encrypted.',
    lubricant: 'Our personal lubricants are water-based, body-safe and NAFDAC-conscious. Check /shop!',
    condom: 'Our condoms are ultra-thin with premium latex & polyurethane options. Shop at /shop.',
    return: 'We accept returns within 7 days for unopened products. Contact hello@xyraa.ng.',
    wholesale: 'Interested in wholesale? Visit our Partner page or email hello@xyraa.ng.',
    default:
      'Thanks for your message! For detailed help, email us at hello@xyraa.ng or browse our shop.',
  };

  toggleChat() {
    this.isOpen.update((v) => !v);
  }

  sendMessage() {
    const text = this.inputText.trim();
    if (!text) return;
    this.messages.update((m) => [...m, { text, from: 'user' }]);
    this.inputText = '';
    this.typing.set(true);
    setTimeout(() => {
      const lower = text.toLowerCase();
      let reply = this.botReplies['default'];
      for (const [key, val] of Object.entries(this.botReplies)) {
        if (lower.includes(key)) { reply = val; break; }
      }
      this.messages.update((m) => [...m, { text: reply, from: 'bot' }]);
      this.typing.set(false);
    }, 900);
  }
}
