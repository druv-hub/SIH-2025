import { useEffect } from 'react';

const ChatbotWidget = () => {
  useEffect(() => {
    // Wait for botpress to be available
    const initBotpress = () => {
      if (window.botpress) {
        window.botpress.on('webchat:ready', () => {
          window.botpress.open();
        });

        window.botpress.init({
          botId: 'be9242d8-6bcc-43b7-8262-78a1a6229c93',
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
            footer: '[⚡ by Paradigms](https://botpress.com/?from=webchat)',
            additionalStylesheetUrl: 'https://files.bpcontent.cloud/2025/12/03/13/20251203134839-KSBR5WD9.css',
            allowFileUpload: true,
            storageLocation: 'sessionStorage',
            soundEnabled: true,
            proactiveMessageEnabled: false,
            proactiveBubbleMessage: 'Hi! 👋 Need help?',
            proactiveBubbleTriggerType: 'afterDelay',
            proactiveBubbleDelayTime: 10,
          },
          clientId: '86d4199d-6a8c-45f2-9556-c5f9453d4cce',
          selector: '#webchat',
        });
      } else {
        // Retry after a short delay
        setTimeout(initBotpress, 100);
      }
    };

    // Start initialization
    initBotpress();
  }, []);

  return (
    <div 
      id="webchat" 
      //className="fixed bottom-5 right-5 z-[1000] rounded-xl overflow-hidden shadow-2xl"
      style={{ 
        width: '500px', 
        height: '500px',
        maxWidth: 'calc(100vw - 40px)',
        maxHeight: 'calc(100vh - 40px)'
      }}
    ></div>
  );
};

export default ChatbotWidget;
