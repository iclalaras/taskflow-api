# TaskFlow API

TaskFlow, yazılım ekiplerinin proje bazında görev takibi yapmasını sağlayan bir REST API’sidir. Her görev bir projeye ve sorumlu çalışana bağlıdır. Ekip üyeleri görevin önceliğini belirleyebilir, çalışma başladığında durumunu güncelleyebilir ve tamamlanan işleri aynı kayıt üzerinden takip edebilir.

API, Node.js ve Express ile çalışır. Görevler yerel bir JSON dosyasında saklanır.

## Kurulum ve çalıştırma

**Gereksinimler:** Node.js 22 veya üzeri ve npm.

Depoyu klonlayın veya GitHub’daki **Code → Download ZIP** seçeneğiyle indirip arşivi açın. Terminalde `package.json` dosyasının bulunduğu klasörde şu komutları çalıştırın:

```bash
npm ci
npm start
```

`npm ci`, bağımlılıkları `package-lock.json` içinde kayıtlı sürümlerle kurar. Sunucu başladığında görev listesini tarayıcıda açabilir veya Postman’dan `GET` isteği gönderebilirsiniz. [Yerel görev listesi](http://localhost:3000/tasks)

Geliştirme sırasında dosya değişikliklerinde sunucunun yeniden başlaması için `npm run dev` kullanın. Sunucuyu **Ctrl+C** ile durdurabilir, portu `PORT` ortam değişkeniyle ayarlayabilirsiniz.

## Sıfırdan proje oluşturma

Yeni bir Node.js ve Express projesinin temelini oluşturmak için boş bir çalışma dizininde şu komutları çalıştırın:

```bash
mkdir taskflow-api
cd taskflow-api
npm init -y
npm i express
```

`npm init -y` varsayılan ayarlarla `package.json` dosyasını oluşturur. `npm i express` Express’i kurar, bağımlılıklara ekler ve kurulan sürümleri `package-lock.json` dosyasına kaydeder.

TaskFlow’da sunucunun giriş dosyası `src/server.js` olarak tanımlanır. Projede kullanılan ES modülü biçimini ve npm komutlarını yeni projeye eklemek için:

```bash
npm pkg set type=module
npm pkg set 'scripts.start=node src/server.js' 'scripts.dev=node --watch src/server.js' 'scripts.test=node --test'
```

Aynı API’yi çalıştırmak için bu depodaki `src/`, `test/` ve `app.json` öğelerini yeni proje dizinine alın. `data/` klasöründe `tasks.json` dosyasını oluşturup başlangıç değeri olarak `[]` yazın. Ardından `npm start` ile sunucuyu başlatın.

## API kullanımı

| İşlem | Yöntem ve yol | Başarılı yanıt |
| --- | --- | --- |
| Görev oluşturma | `POST /tasks` | `201 Created` |
| Görevleri listeleme | `GET /tasks` | `200 OK` |
| Görev detayını görüntüleme | `GET /tasks/:id` | `200 OK` |
| Görev alanlarını güncelleme | `PATCH /tasks/:id` | `200 OK` |
| Görev silme | `DELETE /tasks/:id` | `204 No Content` |

Yeni görev oluştururken istek gövdesini `application/json` biçiminde gönderin:

```json
{
  "project": "Müşteri Portalı",
  "title": "Şifre sıfırlama bağlantısı ekle",
  "description": "Giriş ekranına şifre sıfırlama bağlantısı ekle.",
  "assignee": "Deniz"
}
```

Yeni görev varsayılan olarak `pending` durumunda ve `medium` önceliğinde oluşturulur. Durumunu değiştirmek için oluşturma yanıtındaki `id` ile `PATCH /tasks/:id` adresine `{"status":"in_progress"}` gönderin.

## Testler

Proje dizininde `npm test` komutunu çalıştırın. Testler kendi yerel sunucusunu ve geçici görev dosyasını kullanarak beş görev işlemini, yönlendirmeyi ve hata yanıtlarını doğrular. [HTTP testleri](test/tasks.test.js) · [Postman ekran görüntüleri](postman%20ekran%20goruntuleri/)

## Kod nerede?

| Dosya | Sorumluluk |
| --- | --- |
| [app.json](app.json) | Varsayılan port ve görev yollarının ortak adresi. |
| [server.js](src/server.js) ve [app.js](src/app.js) | Sunucuyu başlatma ve Express uygulamasına yolları bağlama. |
| [taskRoutes.js](src/taskRoutes.js) | Beş HTTP yolunu ilgili görev dosyasına bağlama. |
| [createTask.js](src/tasks/createTask.js), [listTasks.js](src/tasks/listTasks.js), [getTask.js](src/tasks/getTask.js), [updateTask.js](src/tasks/updateTask.js), [deleteTask.js](src/tasks/deleteTask.js) | Sırasıyla ekleme, listeleme, detay, güncelleme ve silme. |
| [validateFields.js](src/tasks/validateFields.js) ve [taskStore.js](src/taskStore.js) | Ortak alan doğrulaması ve JSON dosyasını okuma veya güncelleme. |
| [logger.js](src/logger.js) ve [handleError.js](src/handleError.js) | İstek kaydı ve hata yanıtları. |

## Belgeler

[Proje tanıtımı](docs/proje-tanitimi.md), [veri modeli](docs/veri-modeli-tasarimi.md) ve [API tasarımı](docs/api-tasarimi.md) sistemin işleyişini ve alan kurallarını açıklar.
