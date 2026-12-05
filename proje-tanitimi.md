# TaskFlow | Proje tanıtımı

## Amaç

Software Persona ve TNC Group işbirliğiyle yürütülen Node.js ile Backend Programlama eğitiminin bu bitirme projesinde, bir yazılım ekibinin görev ve proje takibini sağlayan bir REST API geliştiriyoruz. Ekip, aynı görev kaydı üzerinden üç soruya yanıt bulabilmeli. İş hangi projeye ait? Kim üstlendi? Hangi aşamada?

## Senaryo

Bir ekip lideri, müşteri portalı projesinde şifre sıfırlama akışının geliştirilmesi için görev açar. Beklenen davranışı açıklamaya yazar, görevi bir geliştiriciye atar ve yüksek öncelik verir. Geliştirici işe başladığında görevin durumunu günceller. İş bittiğinde görev tamamlandı olarak işaretlenir. Yanlışlıkla açılan bir kayıt silinebilir. Bir görevi tamamlamak, işin geçmişini listede tutar.

## Sistemin işleyişi

Görev, projenin temel kaydıdır. Her görevde proje adı, başlık, açıklama, sorumlu çalışan, öncelik ve durum tutulur. Ekip, görev listesinden kayıtları görüntüler ve tek bir görevin ayrıntılarına kimliğiyle erişir. Görev bilgileri değiştikçe aynı kayıt güncellenir.

İstemci, Express sunucusuna HTTP isteği gönderir. Sunucu görev verisini JSON biçiminde sunar ve her isteğin yöntemini, adresini ve zamanını konsola kaydeder. Postman testlerinde ekleme, listeleme, detay, güncelleme ve silme işlemleri doğrulandı.
