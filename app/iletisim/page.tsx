'use client';

import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, MessageCircle } from 'lucide-react';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  const contactInfo = [
    {
      icon: Phone,
      title: 'Telefon',
      details: ['0850 123 45 67', '0212 345 67 89'],
    },
    {
      icon: Mail,
      title: 'E-posta',
      details: ['info@solarmarket.com', 'satis@solarmarket.com'],
    },
    {
      icon: MapPin,
      title: 'Adres',
      details: ['Enerji Mah. Güneş Cad. No:42', 'Kartal, İstanbul'],
    },
    {
      icon: Clock,
      title: 'Çalışma Saatleri',
      details: ['Hafta içi: 09:00 - 18:00', 'Cumartesi: 09:00 - 14:00'],
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          İletişim
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Sorularınız, teklif talepleriniz veya teknik destek için bizimle
          iletişime geçin. Size en kısa sürede dönüş yapacağız.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm p-6 md:p-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">
              Bize Ulaşın
            </h2>

            {isSubmitted ? (
              <div className="text-center py-8">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                  <Send className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Mesajınız Gönderildi!
                </h3>
                <p className="text-gray-600 mb-4">
                  En kısa sürede size dönüş yapacağız.
                </p>
                <Button variant="outline" onClick={() => setIsSubmitted(false)}>
                  Yeni Mesaj Gönder
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    id="name"
                    name="name"
                    label="Ad Soyad"
                    placeholder="Adınız Soyadınız"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    label="E-posta"
                    placeholder="ornek@email.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    label="Telefon"
                    placeholder="05XX XXX XX XX"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                  <div>
                    <label
                      htmlFor="subject"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Konu
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors"
                      required
                    >
                      <option value="">Konu Seçin</option>
                      <option value="teklif">Teklif Talebi</option>
                      <option value="bilgi">Ürün Bilgisi</option>
                      <option value="teknik">Teknik Destek</option>
                      <option value="siparis">Sipariş Takibi</option>
                      <option value="diger">Diğer</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Mesajınız
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder="Mesajınızı buraya yazın..."
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors resize-none"
                    required
                  />
                </div>

                <Button type="submit" variant="primary" size="lg" className="w-full">
                  <Send className="h-4 w-4 mr-2" />
                  Gönder
                </Button>
              </form>
            )}
          </div>
        </div>

        <div className="space-y-6">
          {contactInfo.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-sm p-6 flex items-start gap-4"
            >
              <div className="bg-primary-100 p-3 rounded-lg">
                <item.icon className="h-6 w-6 text-primary-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
                {item.details.map((detail, i) => (
                  <p key={i} className="text-gray-600 text-sm">
                    {detail}
                  </p>
                ))}
              </div>
            </div>
          ))}

          <a
            href="https://wa.me/908501234567"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-green-500 text-white px-6 py-4 rounded-xl hover:bg-green-600 transition-colors font-medium"
          >
            <MessageCircle className="h-5 w-5" />
            WhatsApp ile İletişime Geçin
          </a>
        </div>
      </div>
    </div>
  );
}
