BABY AI — Redmi 15 का लागि PWA starter

महत्त्वपूर्ण:
- यो install गर्न मिल्ने web-app starter हो, तयार APK होइन।
- AI उत्तर चलाउन सुरक्षित server मा Gemini API key राख्नुपर्छ।
- API key मोबाइलको HTML/JavaScript मा नराख्नुहोस्।
- यो starter ले chat, study/professor/creative/research modes, Nepali/English/Hindi preference, browser voice input/output (browser ले support गरेमा), र local chat history दिन्छ।
- Live web search, image generation, file analysis, reminders/calendar, email sending र पूर्ण ChatGPT-जस्तै multimodal tools अझै जोडिएका छैनन्। तिनका लागि अलग integrations र permissions चाहिन्छन्।

Deploy गर्ने सारांश:
1. यो ZIP GitHub repository मा upload गर्नुहोस्।
2. Render वा Node.js support गर्ने hosting मा repository deploy गर्नुहोस्।
3. Build command खाली राख्नुहोस्; Start command: npm start
4. Environment variable मा GEMINI_API_KEY राख्नुहोस् (Gemini API key Google AI Studio बाट)।
5. Hosting ले दिएको HTTPS URL Redmi 15 को Chrome मा खोल्नुहोस्।
6. Chrome menu (⋮) > Add to Home screen / Install app छान्नुहोस्।

API key सार्वजनिक नगर्नुहोस्। Hosting dashboard को secret/environment variable मै राख्नुहोस्।
