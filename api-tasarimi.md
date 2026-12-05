# TaskFlow | API Tasarım Dokümanı

## HTTP uçları

Beş görev işlemi aşağıdaki yollar üzerinden kullanılabilir.

| Yöntem ve yol | İstek | Başarılı yanıt |
| --- | --- | --- |
| POST /tasks | Yeni görevin alanları | 201 ve oluşturulan görev |
| GET /tasks | Gövde gerekmez | 200 ve kayıtlı görevlerin dizisi. Kayıt yoksa JSON yanıtı `{"message":"Henüz görev yok."}` olur. Tarayıcıda aynı mesaj sayfa olarak gösterilir. |
| GET /tasks/:id | Yolda görev kimliği | 200 ve tek görev |
| PATCH /tasks/:id | Değişen alanlar, örneğin status | 200 ve güncel görev |
| DELETE /tasks/:id | Yolda görev kimliği | 204, boş yanıt gövdesi |

Detay, güncelleme ve silme işlemlerinde kimlik bulunamazsa 404 döner. Gönderilmeyen alanların değerleri korunur ve sunucu updatedAt alanını yeniler. Boş güncelleme, desteklenmeyen alan veya geçersiz alan değeri için 400 döner.

## İsteğin izlediği yol

Sunucunun giriş noktası tüm istekleri önce logger üzerinden geçirir. Logger zaman damgasını, HTTP yöntemini ve istenen adresi konsola yazar. Express, JSON gövdesini okur ve /tasks isteklerini görev router'ına aktarır. Listeleme işleyicisi veri dosyasını okuyup diziyi JSON yanıtı olarak döndürür.

## HTTP durum kodları

| Sınıf | TaskFlow örneği |
| --- | --- |
| 1xx · Bilgilendirme | `Expect: 100-continue` gönderen istemciye Node.js, istek gövdesini gönderebileceğini bildiren 100 ara yanıtını verir. Ardından işlemin nihai yanıtı gelir. |
| 2xx · Başarı | Listeleme, detay ve güncellemede 200, oluşturmada 201 ve yeni kaydın adresini içeren Location başlığı, silmede boş gövdeli 204 döner. |
| 3xx · Yönlendirme | `GET /` isteği 302 ve Location başlığıyla görev listesine yönlendirilir. |
| 4xx · İstemci hatası | Geçersiz JSON veya alanlar için 400, bulunamayan görev ya da yol için 404 döner. |
| 5xx · Sunucu hatası | Veri dosyası okunamazsa sunucu hatayı kaydeder ve istemciye 500 döner. |
