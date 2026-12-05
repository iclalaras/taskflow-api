# TaskFlow

Yazılım ekibinin projelere bağlı görevlerini, sorumlularını, durumlarını ve önceliklerini takip etmek için geliştirilen Node.js ve Express REST API'si.

## Kurulum ve çalıştırma

Node.js 22 veya üzeri ve npm gerekir. Node.js'in standart kurulum paketi npm'i de kurar. Terminalde `node -v` ve `npm -v` komutlarıyla ikisinin de sürümünü kontrol et.

### Dersteki gibi sıfırdan proje oluşturma

Terminalde yeni, boş bir proje klasörü aç ve aşağıdaki komutları sırayla çalıştır:

```bash
npm init -y
npm i express
```

1. `npm init -y` varsayılan ayarları kabul ederek projenin `package.json` dosyasını oluşturur.
2. `npm i express` Express'i `node_modules` klasörüne kurar ve `package.json` içindeki `dependencies` alanına ekler. npm, kurulan sürümleri `package-lock.json` dosyasına kaydeder.

### Teslim edilen TaskFlow projesini çalıştırma

1. GitHub repo sayfasında **Code → Download ZIP** seçeneğini kullan ve arşivi çıkar.
2. Terminalde projeyle birlikte gelen `package.json` ve `package-lock.json` dosyalarının bulunduğu klasöre geç.
3. Kilit dosyasındaki bağımlılıkları kurmak için `npm ci` çalıştır.
4. Sunucuyu `npm start` ile başlat. Geliştirme sırasında dosya değişikliklerinde yeniden başlatmak için `npm run dev` kullanabilirsin.
5. Postman'da GET yöntemini seç, `http://localhost:3000/tasks` adresine istek gönder. Kayıt yoksa 200 OK ve `{"message":"Henüz görev yok."}` döner. Terminalde aynı isteğin zamanını, yöntemini ve adresini görebilirsin.
6. Sunucuyu durdurmak için terminalde Ctrl+C kullan. Farklı bir port gerekirse PORT ortam değişkenini ayarla.

## Görev işlemleri

`POST /tasks` ile görev oluşturulur, `GET /tasks` ile görevler listelenir. Görev oluştururken `project`, `title`, `description` ve `assignee` alanlarını JSON olarak gönder. Durum ve öncelik belirtilmezse yeni görev `pending` ve `medium` değerleriyle başlar.

Oluşturma yanıtındaki kimliği kullanarak `PATCH /tasks/:id` adresine yalnızca değişecek alanları gönder. Örneğin `{"assignee":"Ece","priority":"high"}` sorumluyu ve önceliği birlikte günceller. Tek görevi okumak için `GET /tasks/:id`, silmek için `DELETE /tasks/:id` kullan. Veriler `data/tasks.json` dosyasına kaydedilir. Logger her isteği konsola yazar.

## Kod nerede?

| Dosya | Sorumluluk |
| --- | --- |
| [app.json](app.json) | Varsayılan port ve görev yollarının ortak adresi. |
| [server.js](src/server.js) ve [app.js](src/app.js) | Sunucuyu başlatma ve Express uygulamasına yolları bağlama. |
| [taskRoutes.js](src/taskRoutes.js) | Beş HTTP yolunu ilgili görev dosyasına bağlama. |
| [createTask.js](src/tasks/createTask.js), [listTasks.js](src/tasks/listTasks.js), [getTask.js](src/tasks/getTask.js), [updateTask.js](src/tasks/updateTask.js), [deleteTask.js](src/tasks/deleteTask.js) | Sırasıyla ekleme, listeleme, detay, güncelleme ve silme. |
| [validateFields.js](src/tasks/validateFields.js) ve [taskStore.js](src/taskStore.js) | Ortak alan doğrulaması ve JSON dosyasını okuma veya güncelleme. |
| [logger.js](src/logger.js) ve [handleError.js](src/handleError.js) | İstek kaydı ve hata yanıtları. |

`package.json` npm komutlarını ve bağımlılıkları tanımlar. npm bu bağımlılıkları `node_modules` içine kurar. Uygulama kodu `src` altındadır.

## Test

`npm test` geçici bir görev dosyası ve yerel sunucu ile [HTTP testlerini](test/tasks.test.js) çalıştırır. Testler beş görev işlemini, yönlendirmeyi ve hata yanıtlarını kontrol eder.

## Aşama 1 çıktıları

1. [Proje Tanıtım Dokümanı](docs/proje-tanitimi.md)
2. [Veri Modeli Tasarımı](docs/veri-modeli-tasarimi.md)
3. [API Tasarım Dokümanı](docs/api-tasarimi.md)

- [Yönerge, puanlama ve teslim kontrol listesi](docs/yonerge-kontrolu.md)
