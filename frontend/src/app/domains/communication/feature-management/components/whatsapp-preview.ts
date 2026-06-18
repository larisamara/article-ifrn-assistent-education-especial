import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-whatsapp-preview',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="wp-container">
      <div class="wp-header">
        <div class="avatar">AS</div>
        <div class="header-info">
          <span class="name">Prof. Ana Silva - 5º B</span>
          <span class="status">online</span>
        </div>
        <div class="header-icons">
          <span>📹</span>
          <span>📞</span>
          <span>⋮</span>
        </div>
      </div>
      
      <div class="wp-body">
        <div class="date-chip">HOJE</div>
        
        <div class="message-bubble sender">
          <div class="text" [innerHTML]="formattedMessage"></div>
          <div class="meta">
            <span class="time">14:03</span>
            <span class="check">✓✓</span>
          </div>
        </div>

        <div class="system-message">
          <div class="system-bubble">
            <div class="nexus-logo">
              <span>💬</span> Nexus Edu Inclusivo
            </div>
            <p>Esta mensagem foi enviada via plataforma Nexus Edu. Você pode responder normalmente pelo WhatsApp.</p>
          </div>
        </div>
      </div>

      <div class="wp-footer">
        <span class="emoji-icon">😊</span>
        <div class="input-placeholder">Mensagem</div>
        <span class="clip-icon">📎</span>
        <div class="mic-btn">🎤</div>
      </div>
    </div>
  `,
  styles: [`
    .wp-container {
      width: 100%;
      max-width: 320px;
      height: 500px;
      background: #e5ddd5;
      border-radius: 12px;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      box-shadow: 0 10px 25px rgba(0,0,0,0.1);
      margin: 0 auto;
    }

    .wp-header {
      background: #075e54;
      color: white;
      padding: 10px 12px;
      display: flex;
      align-items: center;
      gap: 10px;

      .avatar {
        width: 32px;
        height: 32px;
        background: #128c7e;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 12px;
        font-weight: 700;
      }

      .header-info {
        flex: 1;
        display: flex;
        flex-direction: column;
        .name { font-size: 13px; font-weight: 600; }
        .status { font-size: 10px; opacity: 0.8; }
      }

      .header-icons {
        display: flex;
        gap: 12px;
        font-size: 14px;
        opacity: 0.9;
      }
    }

    .wp-body {
      flex: 1;
      padding: 15px;
      overflow-y: auto;
      background-image: url('https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png');
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .date-chip {
      background: #d1e4fc;
      padding: 4px 12px;
      border-radius: 6px;
      font-size: 10px;
      font-weight: 600;
      color: #54656f;
      align-self: center;
      margin-bottom: 10px;
    }

    .message-bubble {
      max-width: 85%;
      padding: 6px 10px 4px 10px;
      border-radius: 8px;
      font-size: 13px;
      position: relative;
      line-height: 1.4;

      &.sender {
        align-self: flex-end;
        background: #dcf8c6;
        border-top-right-radius: 0;
      }

      .meta {
        display: flex;
        justify-content: flex-end;
        align-items: center;
        gap: 4px;
        font-size: 9px;
        color: #667781;
        margin-top: 2px;
        .check { color: #34b7f1; }
      }
    }

    .system-message {
      margin-top: 10px;
      .system-bubble {
        background: #fff9c4;
        padding: 10px;
        border-radius: 8px;
        border: 1px solid #ffe082;
        font-size: 11px;
        color: #5d4037;

        .nexus-logo {
          display: flex;
          align-items: center;
          gap: 6px;
          font-weight: 700;
          margin-bottom: 4px;
          color: #2e7d32;
        }
        p { margin: 0; line-height: 1.3; }
      }
    }

    .wp-footer {
      background: #f0f2f5;
      padding: 8px 12px;
      display: flex;
      align-items: center;
      gap: 10px;

      .emoji-icon, .clip-icon { font-size: 18px; color: #54656f; cursor: pointer; }
      
      .input-placeholder {
        flex: 1;
        background: white;
        padding: 8px 12px;
        border-radius: 20px;
        font-size: 14px;
        color: #9ca3af;
      }

      .mic-btn {
        width: 36px;
        height: 36px;
        background: #00a884;
        color: white;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 16px;
      }
    }
  `]
})
export class WhatsAppPreviewComponent {
  @Input() message: string = '';

  get formattedMessage() {
    if (!this.message) return 'Olá! Digite uma mensagem para ver o preview...';
    return this.message.replace(/\\n/g, '<br>').replace(/\\*\\*(.*?)\\*\\*/g, '<strong>$1</strong>');
  }
}
