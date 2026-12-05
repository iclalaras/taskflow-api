# TaskFlow | Veri Modeli Tasarımı

Proje ve sorumlu çalışan ilk sürümde görev üzerinde metin alanlarıdır. Bu seçim, örnekteki ekip işleyişini görev uçlarıyla karşılar. Görev listesi yerel geliştirmede `data/tasks.json` dosyasında bir JSON dizisi olarak tutulur.

| Alan | Tür | Oluşturma ve güncelleme kuralı |
| --- | --- | --- |
| id | metin | Sunucu UUID üretir. Kimlik güncelleme boyunca sabit kalır. |
| project | metin | Görevin ait olduğu proje adı. İstemci oluştururken verir. |
| title | metin | İşin kısa başlığı. İstemci oluştururken verir. |
| description | metin | Yapılacak işin açıklaması. İstemci oluştururken verir. |
| assignee | metin | Sorumlu çalışanın adı. Atama değişirse güncellenebilir. |
| priority | metin | low, medium veya high. Varsayılan medium. |
| status | metin | pending, in_progress veya completed. Varsayılan pending. |
| createdAt | tarih metni | Oluşturma anında sunucunun ürettiği ISO 8601 UTC zamanı. |
| updatedAt | tarih metni | Oluşturmada createdAt ile aynı. Son değişiklikte yenilenir. |
