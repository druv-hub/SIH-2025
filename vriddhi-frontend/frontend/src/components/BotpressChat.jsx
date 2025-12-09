import React, { useEffect } from 'react';

const BOTPRESS_SCRIPT_ID = 'botpress-webchat-script';
const BOTPRESS_STYLE_ID = 'botpress-webchat-style';
const BOTPRESS_SRC = 'https://cdn.botpress.cloud/webchat/v3.3/inject.js';
const BOT_ID = 'be9242d8-6bcc-43b7-8262-78a1a6229c93';
const CLIENT_ID = '86d4199d-6a8c-45f2-9556-c5f9453d4cce';

const BOTPRESS_STYLE = `
  #webchat .bpWebchat {
    position: unset;
    width: 100%;
    height: 100%;
    max-height: 100%;
    max-width: 100%;
  }
  #webchat .bpFab {
    display: none;
  }
`;

const initBotpress = () => {
  if (!window.botpress?.init) return;

  window.botpress.on('webchat:ready', () => {
    window.botpress.open();
  });

  window.botpress.init({
    botId: BOT_ID,
    configuration: {
      version: 'v2',
      botName: 'Vivek',
      botAvatar: 'https://files.bpcontent.cloud/2025/12/03/14/20251203140043-820NWEPH.png',
      botDescription: '',
      fabImage: 'https://files.bpcontent.cloud/2025/12/03/14/20251203140948-330OS2LE.png',
      website: {},
      email: {},
      phone: {},
      termsOfService: {},
      privacyPolicy: {},
      color: '#30a46c',
      variant: 'solid',
      headerVariant: 'solid',
      themeMode: 'light',
      fontFamily: 'Inter',
      radius: 4,
      feedbackEnabled: true,
      footer: '[ by Paradigms](https://botpress.com/?from=webchat)',
      additionalStylesheetUrl: 'https://files.bpcontent.cloud/2025/12/03/13/20251203134839-KSBR5WD9.css',
      allowFileUpload: true,
      storageLocation: 'sessionStorage',
      soundEnabled: true,
      proactiveMessageEnabled: false,
      proactiveBubbleMessage: 'Hi! 👋 Need help?',
      proactiveBubbleTriggerType: 'afterDelay',
      proactiveBubbleDelayTime: 10
    },
    clientId: CLIENT_ID,
    selector: '#webchat'
  });
};

const ensureStyle = () => {
  if (document.getElementById(BOTPRESS_STYLE_ID)) return;
  const style = document.createElement('style');
  style.id = BOTPRESS_STYLE_ID;
  style.textContent = BOTPRESS_STYLE;
  document.head.appendChild(style);
};

const ensureScript = () => {
  if (document.getElementById(BOTPRESS_SCRIPT_ID)) {
    initBotpress();
    return;
  }
  const script = document.createElement('script');
  script.id = BOTPRESS_SCRIPT_ID;
  script.src = BOTPRESS_SRC;
  script.defer = true;
  script.onload = initBotpress;
  document.body.appendChild(script);
};

const BotpressChat = () => {
  useEffect(() => {
    ensureStyle();
    ensureScript();
  }, []);

  return (
    <div
      id="webchat"
      style={{ width: '500px', height: '500px' }}
    />
  );
};

export default BotpressChat;

