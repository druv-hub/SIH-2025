import React, { useState, useEffect, useRef } from 'react';
import { Mail, Phone, MapPin, Send, Instagram, Linkedin, Github, User, MessageCircle, Users, Mic, MicOff } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [isSpeechSupported, setIsSpeechSupported] = useState(false);
  const [isListeningMessage, setIsListeningMessage] = useState(false);
  const recognitionRef = useRef(null);
  const { i18n } = useTranslation();

  const teamMembers = [
    {
      name: 'Dhruv Goel',
      role: 'Team Lead ~ Backend API & Integration',
      bio: 'Agricultural technology enthusiast with 10+ years of experience in farming innovation and digital transformation.',
      email: 'goel.dhruv410@gmail.com',
      phone: '+91 88106 30526',
      social: {
        instagram: 'https://instagram.com/_.goeldhruv',
        linkedin: 'https://linkedin.com/in/rohan-sharma',
        github: 'https://github.com/rohansharma'
      }
    },
    {
      name: 'Shakshi Gangwar',
      role: 'UI/UX Designer',
      bio: 'AI/ML expert specializing in agricultural applications and computer vision for crop health monitoring.',
      email: 'priya@vriddhi.com',
      phone: '+91 98765 43211',
      social: {
        instagram: 'https://instagram.com/priya_tech',
        linkedin: 'https://linkedin.com/in/priya-patel',
        github: 'https://github.com/priyapatel'
      }
    },
    {
      name: 'Rishabh Roy',
      role: 'Frontend Polishing & Design',
      bio: 'Agronomist with expertise in soil science, crop planning, and sustainable farming practices.',
      email: 'amit@vriddhi.com',
      phone: '+91 98765 43212',
      social: {
        instagram: 'https://instagram.com/amit_agro',
        linkedin: 'https://linkedin.com/in/amit-kumar',
        github: 'https://github.com/amitkumar'
      }
    },
    {
      name: 'Ankit Mishra',
      role: 'Product Manager',
      bio: 'Product strategist focused on creating user-centric agricultural solutions for Indian farmers.',
      email: 'sneha@vriddhi.com',
      phone: '+91 98765 43213',
      social: {
        instagram: 'https://instagram.com/sneha_pm',
        linkedin: 'https://linkedin.com/in/sneha-reddy',
        github: 'https://github.com/snehareddy'
      }
    },
    {
      name: 'Vikram Singh',
      role: 'Full Stack Developer',
      bio: 'Software engineer building scalable platforms for agricultural technology and farmer empowerment.',
      email: 'vikram@vriddhi.com',
      phone: '+91 98765 43214',
      social: {
        instagram: 'https://instagram.com/vikram_dev',
        linkedin: 'https://linkedin.com/in/vikram-singh',
        github: 'https://github.com/vikramsingh'
      }
    },
    {
      name: 'Anjali Gupta',
      role: 'Customer Success Lead',
      bio: 'Dedicated to ensuring farmers get maximum value from Vriddhi platform with 24/7 support.',
      email: 'anjali@vriddhi.com',
      phone: '+91 98765 43215',
      social: {
        instagram: 'https://instagram.com/anjali_support',
        linkedin: 'https://linkedin.com/in/anjali-gupta',
        github: 'https://github.com/anjaligupta'
      }
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for contacting us! We will get back to you soon.');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  useEffect(() => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SR) {
      setIsSpeechSupported(true);
      const recog = new SR();
      // Set recognition language based on current language
      const langMap = {
        'en': 'en-IN',
        'hi': 'hi-IN',
        'pa': 'pa-IN'
      };
      recog.lang = langMap[i18n.language] || 'en-IN';
      recog.continuous = true;
      recog.interimResults = true;
      recog.onresult = (event) => {
        let finalText = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalText += transcript + ' ';
          }
        }
        if (finalText) {
          setFormData((prev) => ({
            ...prev,
            message: (prev.message ? prev.message + ' ' : '') + finalText.trim()
          }));
        }
      };
      recog.onerror = () => {
        setIsListeningMessage(false);
      };
      recog.onend = () => {
        setIsListeningMessage(false);
      };
      recognitionRef.current = recog;
    }
  }, [i18n.language]);

  const startMessageListening = () => {
    if (!isSpeechSupported) return;
    try {
      recognitionRef.current && recognitionRef.current.start();
      setIsListeningMessage(true);
    } catch { }
  };

  const stopMessageListening = () => {
    try {
      recognitionRef.current && recognitionRef.current.stop();
    } catch { }
    setIsListeningMessage(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-primary to-accent py-24 text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4 text-shadow-lg">Contact Us</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto text-gray-200 text-shadow-md">
            We're here to help! Reach out to us anytime
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
              <ContactInfoCard
                icon={<Phone className="w-8 h-8 text-primary" />}
                title="Phone"
                info="+91 1800-XXX-XXXX"
                description="Mon-Sat, 9 AM - 6 PM"
              />
              <ContactInfoCard
                icon={<Mail className="w-8 h-8 text-primary" />}
                title="Email"
                info="support@vriddhi.com"
                description="We'll respond within 24 hours"
              />
              <ContactInfoCard
                icon={<MapPin className="w-8 h-8 text-primary" />}
                title="Office"
                info="New Delhi, India"
                description="Serving farmers nationwide"
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              {/* Contact Form */}
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <h2 className="text-3xl font-bold mb-6 text-gray-800">Send us a Message</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <InputField icon={<User />} type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Your Name" required />
                  <InputField icon={<Mail />} type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Your Email" required />
                  <InputField icon={<Phone />} type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="Your Phone" />
                  <div className="relative">
                    <TextareaField icon={<MessageCircle />} name="message" value={formData.message} onChange={handleChange} placeholder="How can we help you?" required />
                    {isSpeechSupported && (
                      <button
                        type="button"
                        onClick={isListeningMessage ? stopMessageListening : startMessageListening}
                        className={`absolute right-3 top-3 p-2 rounded-full ${isListeningMessage ? 'bg-green-600 text-white' : 'text-gray-600 hover:bg-gray-100'
                          }`}
                        aria-label={isListeningMessage ? 'Stop voice input' : 'Start voice input'}
                      >
                        {isListeningMessage ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                      </button>
                    )}
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-primary to-accent text-white px-8 py-4 rounded-lg font-bold text-lg hover:from-primary/90 hover:to-accent/90 transition-all transform hover:scale-105 shadow-lg flex items-center justify-center gap-2"
                  >
                    <Send className="w-5 h-5" />
                    Send Message
                  </button>
                </form>
              </div>

              {/* Team Section */}
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <h2 className="text-3xl font-bold mb-6 text-gray-800 text-center">Meet Our Team</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {teamMembers.map((member, index) => (
                    <TeamMemberCard key={index} member={member} />
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Help Banner */}
            <div className="mt-16 bg-gradient-to-r from-blue-500 to-indigo-600 text-white p-8 rounded-2xl shadow-lg flex flex-col md:flex-row items-center justify-between">
              <div>
                <h3 className="text-2xl font-bold mb-2">
                  Need immediate help?
                </h3>
                <p className="mb-4 md:mb-0">
                  Use our Quick Help chatbot for instant answers to farming questions!
                </p>
              </div>
              <button
                onClick={() => window.botpress?.open?.()}
                className="bg-white text-blue-600 px-6 py-3 rounded-lg font-bold hover:bg-gray-100 transition-all transform hover:scale-105 shadow-md"
              >
                Open Quick Help
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ContactInfoCard = ({ icon, title, info, description }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 text-center transition-transform transform hover:-translate-y-1 hover:shadow-xl">
      <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-gray-800 mb-2">{title}</h3>
      <p className="text-lg font-semibold text-primary mb-1">{info}</p>
      <p className="text-sm text-gray-500">{description}</p>
    </div>
  );
};

const TeamMemberCard = ({ member }) => (
  <div className="text-center">
    <div className="w-20 h-20 bg-gradient-to-br from-primary/10 to-accent/10 rounded-full flex items-center justify-center mx-auto mb-2">
      <Users className="w-10 h-10 text-primary" />
    </div>
    <h4 className="font-bold text-gray-800">{member.name}</h4>
    <p className="text-sm text-gray-500">{member.role.split('~')[0]}</p>
  </div>
);

const InputField = ({ icon, ...props }) => (
  <div className="relative">
    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
      {React.cloneElement(icon, { className: 'h-5 w-5 text-gray-400' })}
    </div>
    <input {...props} className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent bg-gray-50" />
  </div>
);

const TextareaField = ({ icon, ...props }) => (
  <div className="relative">
    <div className="absolute top-4 left-4">
      {React.cloneElement(icon, { className: 'h-5 w-5 text-gray-400' })}
    </div>
    <textarea {...props} rows={5} className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent resize-none bg-gray-50" />
  </div>
);

export default ContactPage;
